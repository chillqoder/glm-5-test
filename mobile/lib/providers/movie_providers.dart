import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../data/movie_repository.dart';
import '../domain/movie.dart';

final movieRepositoryProvider = Provider<MovieRepository>((ref) {
  return MovieRepository();
});

final initializedProvider = FutureProvider<void>((ref) async {
  final repo = ref.read(movieRepositoryProvider);
  await repo.init();
});

final allMoviesProvider = Provider<List<Movie>>((ref) {
  final repo = ref.watch(movieRepositoryProvider);
  return repo.loadAll();
});

final favoritesProvider = Provider<List<Movie>>((ref) {
  final repo = ref.watch(movieRepositoryProvider);
  return repo.getFavorites();
});

final swipeStackProvider =
    StateNotifierProvider<SwipeStackNotifier, List<Movie>>((ref) {
      final repo = ref.read(movieRepositoryProvider);
      return SwipeStackNotifier(repo);
    });

class SwipeStackNotifier extends StateNotifier<List<Movie>> {
  final MovieRepository _repo;

  SwipeStackNotifier(this._repo) : super([]) {
    _init();
  }

  void _init() {
    state = _repo.getRandomStack(count: 20);
  }

  Movie? get currentCard => state.isNotEmpty ? state.first : null;

  int get remainingCount => state.length;

  Future<void> swipeRight() async {
    if (state.isEmpty) return;
    final movie = state.first;
    await _repo.swipeRight(movie.id);
    state = state.sublist(1);
  }

  Future<void> swipeLeft() async {
    if (state.isEmpty) return;
    final movie = state.first;
    await _repo.swipeLeft(movie.id);
    state = state.sublist(1);
  }

  Future<void> undo() async {
    await _repo.undo();
    final current = _repo.getCurrentCard();
    if (current != null) {
      state = [current, ...state];
    }
  }

  bool get canUndo => _repo.canUndo();

  void reset() {
    _repo.resetStack();
    state = _repo.getRandomStack(count: 20);
  }
}

final searchQueryProvider = StateProvider<String>((ref) => '');
final selectedGenresProvider = StateProvider<Set<String>>((ref) => {});
final selectedMoodsProvider = StateProvider<Set<String>>((ref) => {});
final minRatingProvider = StateProvider<double?>((ref) => null);
final maxDurationProvider = StateProvider<int?>((ref) => null);

final filteredMoviesProvider = Provider<List<Movie>>((ref) {
  final repo = ref.watch(movieRepositoryProvider);
  final query = ref.watch(searchQueryProvider);
  final genres = ref.watch(selectedGenresProvider);
  final minRating = ref.watch(minRatingProvider);
  final maxDuration = ref.watch(maxDurationProvider);

  return repo.searchWithFilters(
    query: query,
    genres: genres.toList(),
    minRating: minRating,
    maxDuration: maxDuration,
  );
});

final moviesByMoodProvider = Provider<List<Movie>>((ref) {
  final repo = ref.watch(movieRepositoryProvider);
  final moods = ref.watch(selectedMoodsProvider);
  return repo.getByMoods(moods.toList());
});

final randomMovieByMoodProvider = Provider<Movie?>((ref) {
  final repo = ref.watch(movieRepositoryProvider);
  final moods = ref.watch(selectedMoodsProvider);
  return repo.getRandomByMood(moods.toList());
});

final allGenresProvider = Provider<List<String>>((ref) {
  final repo = ref.watch(movieRepositoryProvider);
  return repo.getAllGenres();
});

final allMoodsProvider = Provider<List<String>>((ref) {
  final repo = ref.watch(movieRepositoryProvider);
  return repo.getAllMoods();
});

final movieByIdProvider = Provider.family<Movie?, String>((ref, id) {
  final repo = ref.watch(movieRepositoryProvider);
  return repo.getById(id);
});
