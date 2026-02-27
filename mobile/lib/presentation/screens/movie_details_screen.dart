import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../domain/movie.dart';
import '../../providers/movie_providers.dart';
import '../theme/app_theme.dart';

class MovieDetailsScreen extends ConsumerWidget {
  final String movieId;

  const MovieDetailsScreen({super.key, required this.movieId});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final movie = ref.watch(movieByIdProvider(movieId));

    if (movie == null) {
      return Scaffold(
        appBar: AppBar(),
        body: const Center(child: Text('Фильм не найден')),
      );
    }

    return Scaffold(
      body: CustomScrollView(
        slivers: [
          _buildAppBar(context, movie),
          SliverToBoxAdapter(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  _buildHeader(context, movie),
                  const SizedBox(height: 16),
                  _buildMetadata(context, movie),
                  const SizedBox(height: 16),
                  _buildDescription(context, movie),
                  const SizedBox(height: 16),
                  _buildGenres(context, movie),
                  const SizedBox(height: 16),
                  _buildMoods(context, movie),
                  const SizedBox(height: 16),
                  _buildCast(context, movie),
                  const SizedBox(height: 80),
                ],
              ),
            ),
          ),
        ],
      ),
      floatingActionButton: _buildFavoriteButton(ref, movie),
    );
  }

  Widget _buildAppBar(BuildContext context, Movie movie) {
    return SliverAppBar(
      expandedHeight: 250,
      pinned: true,
      backgroundColor: AppTheme.background,
      flexibleSpace: FlexibleSpaceBar(
        background: Stack(
          fit: StackFit.expand,
          children: [
            movie.backdrop.startsWith('http')
                ? Image.network(
                    movie.backdrop,
                    fit: BoxFit.cover,
                    errorBuilder: (_, __, ___) => _buildBackdropPlaceholder(),
                  )
                : _buildBackdropPlaceholder(),
            Container(
              decoration: BoxDecoration(
                gradient: LinearGradient(
                  begin: Alignment.topCenter,
                  end: Alignment.bottomCenter,
                  colors: [
                    Colors.transparent,
                    AppTheme.background.withOpacity(0.8),
                    AppTheme.background,
                  ],
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildBackdropPlaceholder() {
    return Container(
      color: AppTheme.surface,
      child: const Center(
        child: Icon(Icons.movie, size: 64, color: AppTheme.secondaryText),
      ),
    );
  }

  Widget _buildHeader(BuildContext context, Movie movie) {
    return Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        ClipRRect(
          borderRadius: BorderRadius.circular(12),
          child: SizedBox(
            width: 100,
            height: 150,
            child: movie.poster.startsWith('http')
                ? Image.network(
                    movie.poster,
                    fit: BoxFit.cover,
                    errorBuilder: (_, __, ___) => _buildPosterPlaceholder(),
                  )
                : _buildPosterPlaceholder(),
          ),
        ),
        const SizedBox(width: 16),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                movie.title,
                style: Theme.of(context).textTheme.headlineSmall,
              ),
              if (movie.originalTitle != null) ...[
                const SizedBox(height: 4),
                Text(
                  movie.originalTitle!,
                  style: Theme.of(context).textTheme.bodySmall,
                ),
              ],
              const SizedBox(height: 8),
              Row(
                children: [
                  Container(
                    padding: const EdgeInsets.symmetric(
                      horizontal: 8,
                      vertical: 4,
                    ),
                    decoration: BoxDecoration(
                      color: Colors.amber.withOpacity(0.2),
                      borderRadius: BorderRadius.circular(8),
                    ),
                    child: Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        const Icon(Icons.star, color: Colors.amber, size: 16),
                        const SizedBox(width: 4),
                        Text(
                          movie.rating.toStringAsFixed(1),
                          style: const TextStyle(
                            color: Colors.amber,
                            fontWeight: FontWeight.w600,
                          ),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ],
          ),
        ),
      ],
    );
  }

  Widget _buildPosterPlaceholder() {
    return Container(
      color: AppTheme.surface,
      child: const Center(
        child: Icon(Icons.movie, size: 32, color: AppTheme.secondaryText),
      ),
    );
  }

  Widget _buildMetadata(BuildContext context, Movie movie) {
    return Row(
      children: [
        _buildInfoChip(context, Icons.calendar_today, movie.year.toString()),
        const SizedBox(width: 12),
        _buildInfoChip(context, Icons.access_time, movie.durationFormatted),
        const SizedBox(width: 12),
        _buildInfoChip(context, Icons.person, movie.director),
      ],
    );
  }

  Widget _buildInfoChip(BuildContext context, IconData icon, String text) {
    return Expanded(
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(icon, size: 16, color: AppTheme.secondaryText),
          const SizedBox(width: 4),
          Flexible(
            child: Text(
              text,
              style: Theme.of(context).textTheme.bodySmall,
              overflow: TextOverflow.ellipsis,
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildDescription(BuildContext context, Movie movie) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text('Описание', style: Theme.of(context).textTheme.labelLarge),
        const SizedBox(height: 8),
        Text(movie.description, style: Theme.of(context).textTheme.bodyMedium),
      ],
    );
  }

  Widget _buildGenres(BuildContext context, Movie movie) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text('Жанры', style: Theme.of(context).textTheme.labelLarge),
        const SizedBox(height: 8),
        Wrap(
          spacing: 8,
          runSpacing: 8,
          children: movie.genres.map((genre) {
            return Chip(
              label: Text(genre),
              backgroundColor: AppTheme.surface,
              side: BorderSide.none,
            );
          }).toList(),
        ),
      ],
    );
  }

  Widget _buildMoods(BuildContext context, Movie movie) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text('Настроение', style: Theme.of(context).textTheme.labelLarge),
        const SizedBox(height: 8),
        Wrap(
          spacing: 8,
          runSpacing: 8,
          children: movie.moods.map((mood) {
            return Container(
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
              decoration: BoxDecoration(
                color: AppTheme.accent.withOpacity(0.2),
                borderRadius: BorderRadius.circular(16),
              ),
              child: Text(mood, style: const TextStyle(color: AppTheme.accent)),
            );
          }).toList(),
        ),
      ],
    );
  }

  Widget _buildCast(BuildContext context, Movie movie) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text('В ролях', style: Theme.of(context).textTheme.labelLarge),
        const SizedBox(height: 8),
        Wrap(
          spacing: 8,
          runSpacing: 8,
          children: movie.cast.map((actor) {
            return Container(
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
              decoration: BoxDecoration(
                color: AppTheme.surface,
                borderRadius: BorderRadius.circular(16),
              ),
              child: Text(actor),
            );
          }).toList(),
        ),
      ],
    );
  }

  Widget _buildFavoriteButton(WidgetRef ref, Movie movie) {
    return FloatingActionButton.extended(
      onPressed: () async {
        await ref.read(movieRepositoryProvider).toggleFavorite(movie.id);
        ref.invalidate(favoritesProvider);
        ref.invalidate(movieByIdProvider);
      },
      backgroundColor: movie.isFavorite ? AppTheme.error : AppTheme.accent,
      icon: Icon(
        movie.isFavorite ? Icons.favorite : Icons.favorite_border,
        color: Colors.white,
      ),
      label: Text(
        movie.isFavorite ? 'Удалить из избранного' : 'В избранное',
        style: const TextStyle(color: Colors.white),
      ),
    );
  }
}
