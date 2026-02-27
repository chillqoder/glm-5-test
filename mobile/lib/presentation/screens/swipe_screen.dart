import 'dart:math';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../domain/movie.dart';
import '../../providers/movie_providers.dart';
import '../theme/app_theme.dart';
import '../widgets/movie_card.dart';
import 'movie_details_screen.dart';

class SwipeScreen extends ConsumerStatefulWidget {
  const SwipeScreen({super.key});

  @override
  ConsumerState<SwipeScreen> createState() => _SwipeScreenState();
}

class _SwipeScreenState extends ConsumerState<SwipeScreen> {
  double _dragPosition = 0;
  bool _isSwipingRight = false;
  bool _isSwipingLeft = false;

  @override
  void initState() {
    super.initState();
  }

  void _onHorizontalDragUpdate(DragUpdateDetails details) {
    setState(() {
      _dragPosition += details.delta.dx;
      _isSwipingRight = _dragPosition > 50;
      _isSwipingLeft = _dragPosition < -50;
    });
  }

  void _onHorizontalDragEnd(DragEndDetails details) {
    if (_dragPosition.abs() > 100) {
      _performSwipe(_dragPosition > 0);
    } else {
      setState(() {
        _dragPosition = 0;
        _isSwipingRight = false;
        _isSwipingLeft = false;
      });
    }
  }

  void _performSwipe(bool isRight) async {
    final stack = ref.read(swipeStackProvider);
    if (stack.isEmpty) return;

    setState(() {
      _dragPosition = isRight ? 400 : -400;
    });

    await Future.delayed(const Duration(milliseconds: 200));

    if (isRight) {
      await ref.read(swipeStackProvider.notifier).swipeRight();
    } else {
      await ref.read(swipeStackProvider.notifier).swipeLeft();
    }

    setState(() {
      _dragPosition = 0;
      _isSwipingRight = false;
      _isSwipingLeft = false;
    });
  }

  void _handleLike() => _performSwipe(true);
  void _handleDislike() => _performSwipe(false);

  void _handleUndo() async {
    await ref.read(swipeStackProvider.notifier).undo();
    setState(() {});
  }

  void _navigateToDetails(Movie movie) {
    Navigator.push(
      context,
      MaterialPageRoute(
        builder: (context) => MovieDetailsScreen(movieId: movie.id),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final stack = ref.watch(swipeStackProvider);
    final remainingCount = ref.read(swipeStackProvider.notifier).remainingCount;
    final canUndo = ref.read(swipeStackProvider.notifier).canUndo;

    return Scaffold(
      body: SafeArea(
        child: Column(
          children: [
            Padding(
              padding: const EdgeInsets.all(16),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Text(
                    'Выбери фильм',
                    style: Theme.of(context).textTheme.headlineMedium,
                  ),
                  Text(
                    'Осталось: $remainingCount',
                    style: Theme.of(context).textTheme.bodySmall,
                  ),
                ],
              ),
            ),
            Expanded(
              child: stack.isEmpty
                  ? _buildEmptyState()
                  : _buildCardStack(stack),
            ),
            _buildActionButtons(canUndo),
          ],
        ),
      ),
    );
  }

  Widget _buildEmptyState() {
    return Center(
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Icon(
            Icons.movie_filter_outlined,
            size: 80,
            color: AppTheme.secondaryText,
          ),
          const SizedBox(height: 16),
          Text(
            'Фильмы закончились!',
            style: Theme.of(context).textTheme.headlineSmall,
          ),
          const SizedBox(height: 8),
          TextButton(
            onPressed: () => ref.read(swipeStackProvider.notifier).reset(),
            child: const Text('Начать сначала'),
          ),
        ],
      ),
    );
  }

  Widget _buildCardStack(List<Movie> stack) {
    return GestureDetector(
      onHorizontalDragUpdate: _onHorizontalDragUpdate,
      onHorizontalDragEnd: _onHorizontalDragEnd,
      child: Stack(
        alignment: Alignment.center,
        children: [
          for (int i = min(2, stack.length - 1); i >= 0; i--)
            Transform.translate(
              offset: Offset(i * 8.0, i * 4.0),
              child: Transform.scale(
                scale: 1 - (i * 0.05),
                child: i == 0
                    ? _buildTopCard(stack[i])
                    : Opacity(opacity: 0.7, child: MovieCard(movie: stack[i])),
              ),
            ),
          _buildSwipeIndicators(),
        ],
      ),
    );
  }

  Widget _buildTopCard(Movie movie) {
    return Transform.translate(
      offset: Offset(_dragPosition, 0),
      child: Transform.rotate(
        angle: _dragPosition * 0.0005,
        child: GestureDetector(
          onTap: () => _navigateToDetails(movie),
          child: MovieCard(movie: movie),
        ),
      ),
    );
  }

  Widget _buildSwipeIndicators() {
    return Positioned.fill(
      child: IgnorePointer(
        child: Stack(
          children: [
            Positioned(
              left: 24,
              top: 0,
              bottom: 0,
              child: AnimatedOpacity(
                opacity: _isSwipingRight ? 1 : 0,
                duration: const Duration(milliseconds: 100),
                child: Container(
                  padding: const EdgeInsets.symmetric(
                    horizontal: 16,
                    vertical: 8,
                  ),
                  decoration: BoxDecoration(
                    color: AppTheme.like,
                    borderRadius: BorderRadius.circular(8),
                  ),
                  child: const Icon(
                    Icons.favorite,
                    color: Colors.white,
                    size: 32,
                  ),
                ),
              ),
            ),
            Positioned(
              right: 24,
              top: 0,
              bottom: 0,
              child: AnimatedOpacity(
                opacity: _isSwipingLeft ? 1 : 0,
                duration: const Duration(milliseconds: 100),
                child: Container(
                  padding: const EdgeInsets.symmetric(
                    horizontal: 16,
                    vertical: 8,
                  ),
                  decoration: BoxDecoration(
                    color: AppTheme.dislike,
                    borderRadius: BorderRadius.circular(8),
                  ),
                  child: const Icon(Icons.close, color: Colors.white, size: 32),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildActionButtons(bool canUndo) {
    return Padding(
      padding: const EdgeInsets.all(24),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceEvenly,
        children: [
          IconButton(
            onPressed: canUndo ? _handleUndo : null,
            icon: Icon(
              Icons.undo,
              size: 32,
              color: canUndo ? AppTheme.primaryText : AppTheme.secondaryText,
            ),
          ),
          _buildCircleButton(
            icon: Icons.close,
            color: AppTheme.dislike,
            onPressed: _handleDislike,
          ),
          _buildCircleButton(
            icon: Icons.favorite,
            color: AppTheme.like,
            onPressed: _handleLike,
          ),
          IconButton(
            onPressed: () {},
            icon: const Icon(
              Icons.lightbulb_outline,
              size: 32,
              color: AppTheme.secondaryText,
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildCircleButton({
    required IconData icon,
    required Color color,
    required VoidCallback onPressed,
  }) {
    return Container(
      decoration: BoxDecoration(
        color: color.withOpacity(0.2),
        shape: BoxShape.circle,
      ),
      child: IconButton(
        onPressed: onPressed,
        icon: Icon(icon, color: color, size: 32),
      ),
    );
  }
}
