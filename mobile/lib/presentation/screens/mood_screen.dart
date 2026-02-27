import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../providers/movie_providers.dart';
import '../theme/app_theme.dart';
import 'movie_details_screen.dart';

class MoodScreen extends ConsumerStatefulWidget {
  const MoodScreen({super.key});

  @override
  ConsumerState<MoodScreen> createState() => _MoodScreenState();
}

class _MoodScreenState extends ConsumerState<MoodScreen> {
  final Map<String, String> _moodLabelsRu = {
    'romantic': 'Романтичный',
    'funny': 'Смешной',
    'tense': 'Напряжённый',
    'dark': 'Тёмный',
    'intense': 'Интенсивный',
    'emotional': 'Эмоциональный',
    'inspiring': 'Вдохновляющий',
    'thrilling': 'Захватывающий',
    'calm': 'Спокойный',
    'sad': 'Грустный',
    'nostalgic': 'Ностальгический',
    'adventurous': 'Приключенческий',
    'intellectual': 'Интеллектуальный',
    'scifi': 'Научная фантастика',
    'horror': 'Ужасы',
    'touching': 'Трогательный',
    'epic': 'Эпический',
    'philosophical': 'Философский',
    'psychological': 'Психологический',
    'musical': 'Музыкальный',
    'magical': 'Волшебный',
    'family': 'Семейный',
    'heroic': 'Героический',
    'tragic': 'Трагический',
    'social': 'Социальный',
    'unexpected': 'Неожиданный',
    'stylish': 'Стильный',
    'crazy': 'Безумный',
    'historical': 'Исторический',
    'action': 'Боевик',
  };

  @override
  Widget build(BuildContext context) {
    final allMoods = ref.watch(allMoodsProvider);
    final selectedMoods = ref.watch(selectedMoodsProvider);

    return Scaffold(
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                'Какое настроение?',
                style: Theme.of(context).textTheme.headlineMedium,
              ),
              const SizedBox(height: 8),
              Text(
                'Выберите одно или несколько настроений',
                style: Theme.of(context).textTheme.bodySmall,
              ),
              const SizedBox(height: 24),
              Expanded(
                child: GridView.builder(
                  gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
                    crossAxisCount: 2,
                    mainAxisSpacing: 12,
                    crossAxisSpacing: 12,
                    childAspectRatio: 2.5,
                  ),
                  itemCount: allMoods.length,
                  itemBuilder: (context, index) {
                    final mood = allMoods[index];
                    final isSelected = selectedMoods.contains(mood);

                    return _buildMoodChip(
                      mood: mood,
                      label: _moodLabelsRu[mood] ?? mood,
                      isSelected: isSelected,
                      onTap: () {
                        final newMoods = Set<String>.from(selectedMoods);
                        if (isSelected) {
                          newMoods.remove(mood);
                        } else {
                          newMoods.add(mood);
                        }
                        ref.read(selectedMoodsProvider.notifier).state =
                            newMoods;
                      },
                    );
                  },
                ),
              ),
              const SizedBox(height: 16),
              SizedBox(
                width: double.infinity,
                child: ElevatedButton(
                  onPressed: selectedMoods.isEmpty ? null : _selectMovie,
                  style: ElevatedButton.styleFrom(
                    backgroundColor: AppTheme.accent,
                    foregroundColor: AppTheme.background,
                    padding: const EdgeInsets.symmetric(vertical: 16),
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(12),
                    ),
                  ),
                  child: const Text(
                    'Подобрать фильм',
                    style: TextStyle(fontSize: 16, fontWeight: FontWeight.w600),
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildMoodChip({
    required String mood,
    required String label,
    required bool isSelected,
    required VoidCallback onTap,
  }) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        decoration: BoxDecoration(
          color: isSelected
              ? AppTheme.accent.withOpacity(0.2)
              : AppTheme.surface,
          borderRadius: BorderRadius.circular(12),
          border: Border.all(
            color: isSelected ? AppTheme.accent : Colors.transparent,
            width: 2,
          ),
        ),
        child: Center(
          child: Text(
            label,
            style: TextStyle(
              color: isSelected ? AppTheme.accent : AppTheme.primaryText,
              fontWeight: isSelected ? FontWeight.w600 : FontWeight.normal,
            ),
          ),
        ),
      ),
    );
  }

  void _selectMovie() {
    final movie = ref.read(randomMovieByMoodProvider);
    if (movie != null) {
      Navigator.push(
        context,
        MaterialPageRoute(
          builder: (context) => MovieDetailsScreen(movieId: movie.id),
        ),
      );
    } else {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text('Фильмы с выбранными настроениями не найдены'),
        ),
      );
    }
  }
}
