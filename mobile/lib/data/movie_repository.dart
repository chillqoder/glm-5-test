import 'dart:convert';
import 'dart:math';
import 'package:flutter/services.dart';
import 'package:hive_flutter/hive_flutter.dart';
import '../domain/movie.dart';

class MovieRepository {
  static const String _moviesBoxName = 'movies';
  static const String _favoritesBoxName = 'favorites';
  static const String _swipeHistoryBoxName = 'swipe_history';

  late Box<dynamic> _favoritesBox;
  late Box<List<String>> _swipeHistoryBox;
  List<Movie> _allMovies = [];
  List<Movie> _swipeStack = [];
  final Random _random = Random();

  Future<void> init() async {
    await Hive.initFlutter();
    _favoritesBox = await Hive.openBox(_favoritesBoxName);
    _swipeHistoryBox = await Hive.openBox<List<String>>(_swipeHistoryBoxName);

    final String jsonString = await rootBundle.loadString('assets/movies.json');
    final List<dynamic> jsonList = json.decode(jsonString);
    _allMovies = jsonList.map((json) => Movie.fromJson(json)).toList();

    _loadUserPreferences();
    _initSwipeStack();
  }

  void _loadUserPreferences() {
    for (final movie in _allMovies) {
      final isFavorite =
          _favoritesBox.get(movie.id, defaultValue: false) as bool;
      movie.isFavorite = isFavorite;
    }
  }

  void _initSwipeStack() {
    _swipeStack = List.from(_allMovies);
    _swipeStack.shuffle(_random);
  }

  List<Movie> loadAll() {
    return List.from(_allMovies);
  }

  Movie? getById(String id) {
    try {
      return _allMovies.firstWhere((m) => m.id == id);
    } catch (_) {
      return null;
    }
  }

  List<Movie> getRandomStack({int count = 20}) {
    if (_swipeStack.length < count) {
      _initSwipeStack();
    }
    return _swipeStack.take(count).toList();
  }

  Movie? getCurrentCard() {
    if (_swipeStack.isEmpty) {
      _initSwipeStack();
    }
    return _swipeStack.isNotEmpty ? _swipeStack.first : null;
  }

  int getRemainingCardsCount() => _swipeStack.length;

  Movie? getRandomByMood(List<String> moods) {
    final filtered = _allMovies.where((movie) {
      return moods.any((mood) => movie.moods.contains(mood));
    }).toList();

    if (filtered.isEmpty) return null;

    filtered.shuffle(_random);
    return filtered.first;
  }

  List<Movie> getByMoods(List<String> moods) {
    if (moods.isEmpty) return [];

    return _allMovies.where((movie) {
      return moods.any((mood) => movie.moods.contains(mood));
    }).toList();
  }

  List<Movie> search(String query) {
    if (query.isEmpty) return _allMovies;

    final lowerQuery = query.toLowerCase();
    return _allMovies.where((movie) {
      return movie.title.toLowerCase().contains(lowerQuery) ||
          (movie.originalTitle?.toLowerCase().contains(lowerQuery) ?? false) ||
          movie.cast.any((actor) => actor.toLowerCase().contains(lowerQuery)) ||
          movie.director.toLowerCase().contains(lowerQuery) ||
          movie.tags.any((tag) => tag.toLowerCase().contains(lowerQuery));
    }).toList();
  }

  List<Movie> searchWithFilters({
    String query = '',
    List<String>? genres,
    double? minRating,
    int? maxDuration,
  }) {
    var results = search(query);

    if (genres != null && genres.isNotEmpty) {
      results = results.where((movie) {
        return genres.any((genre) => movie.genres.contains(genre));
      }).toList();
    }

    if (minRating != null) {
      results = results.where((movie) => movie.rating >= minRating).toList();
    }

    if (maxDuration != null) {
      results = results
          .where((movie) => movie.duration <= maxDuration)
          .toList();
    }

    return results;
  }

  Future<void> toggleFavorite(String id) async {
    final movie = getById(id);
    if (movie != null) {
      movie.isFavorite = !movie.isFavorite;
      await _favoritesBox.put(id, movie.isFavorite);
    }
  }

  Future<void> addToFavorites(String id) async {
    final movie = getById(id);
    if (movie != null && !movie.isFavorite) {
      movie.isFavorite = true;
      await _favoritesBox.put(id, true);
    }
  }

  Future<void> removeFromFavorites(String id) async {
    final movie = getById(id);
    if (movie != null && movie.isFavorite) {
      movie.isFavorite = false;
      await _favoritesBox.put(id, false);
    }
  }

  List<Movie> getFavorites() {
    return _allMovies.where((movie) => movie.isFavorite).toList();
  }

  Future<void> swipeRight(String movieId) async {
    final history = _swipeHistoryBox.get('history', defaultValue: [])!;
    history.add('$movieId:right');
    await _swipeHistoryBox.put('history', history);

    await addToFavorites(movieId);
    _swipeStack.removeWhere((m) => m.id == movieId);
  }

  Future<void> swipeLeft(String movieId) async {
    final history = _swipeHistoryBox.get('history', defaultValue: [])!;
    history.add('$movieId:left');
    await _swipeHistoryBox.put('history', history);

    _swipeStack.removeWhere((m) => m.id == movieId);
  }

  Future<void> undo() async {
    final history = _swipeHistoryBox.get('history', defaultValue: [])!;
    if (history.isEmpty) return;

    final lastAction = history.removeLast();
    await _swipeHistoryBox.put('history', history);

    final parts = lastAction.split(':');
    final movieId = parts[0];
    final action = parts[1];

    final movie = getById(movieId);
    if (movie != null) {
      _swipeStack.insert(0, movie);

      if (action == 'right') {
        await removeFromFavorites(movieId);
      }
    }
  }

  bool canUndo() {
    final history = _swipeHistoryBox.get('history', defaultValue: [])!;
    return history.isNotEmpty;
  }

  Future<void> resetStack() async {
    _initSwipeStack();
    await _swipeHistoryBox.put('history', []);
  }

  List<String> getAllGenres() {
    final genres = <String>{};
    for (final movie in _allMovies) {
      genres.addAll(movie.genres);
    }
    return genres.toList()..sort();
  }

  List<String> getAllMoods() {
    final moods = <String>{};
    for (final movie in _allMovies) {
      moods.addAll(movie.moods);
    }
    return moods.toList()..sort();
  }
}
