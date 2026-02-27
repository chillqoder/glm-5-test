import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../theme/app_theme.dart';

class SettingsScreen extends ConsumerStatefulWidget {
  const SettingsScreen({super.key});

  @override
  ConsumerState<SettingsScreen> createState() => _SettingsScreenState();
}

class _SettingsScreenState extends ConsumerState<SettingsScreen> {
  bool _notificationsEnabled = true;
  bool _darkModeEnabled = true;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: SafeArea(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Padding(
              padding: const EdgeInsets.all(16),
              child: Text(
                'Настройки',
                style: Theme.of(context).textTheme.headlineMedium,
              ),
            ),
            Expanded(
              child: ListView(
                children: [
                  _buildSectionHeader('Внешний вид'),
                  _buildSettingTile(
                    icon: Icons.dark_mode,
                    title: 'Тёмная тема',
                    subtitle: 'Использовать тёмную тему оформления',
                    trailing: Switch(
                      value: _darkModeEnabled,
                      onChanged: (value) {
                        setState(() {
                          _darkModeEnabled = value;
                        });
                      },
                      activeColor: AppTheme.accent,
                    ),
                  ),
                  const Divider(height: 1),
                  _buildSectionHeader('Уведомления'),
                  _buildSettingTile(
                    icon: Icons.notifications,
                    title: 'Уведомления',
                    subtitle: 'Получать уведомления о новых фильмах',
                    trailing: Switch(
                      value: _notificationsEnabled,
                      onChanged: (value) {
                        setState(() {
                          _notificationsEnabled = value;
                        });
                      },
                      activeColor: AppTheme.accent,
                    ),
                  ),
                  const Divider(height: 1),
                  _buildSectionHeader('Данные'),
                  _buildSettingTile(
                    icon: Icons.delete_outline,
                    title: 'Очистить историю',
                    subtitle: 'Удалить все данные о просмотренных фильмах',
                    onTap: _showClearDataDialog,
                  ),
                  const Divider(height: 1),
                  _buildSettingTile(
                    icon: Icons.favorite_border,
                    title: 'Очистить избранное',
                    subtitle: 'Удалить все фильмы из избранного',
                    onTap: _showClearFavoritesDialog,
                  ),
                  const Divider(height: 1),
                  _buildSectionHeader('О приложении'),
                  _buildSettingTile(
                    icon: Icons.info_outline,
                    title: 'Версия',
                    subtitle: '1.0.0',
                  ),
                  const Divider(height: 1),
                  _buildSettingTile(
                    icon: Icons.code,
                    title: 'Открытый исходный код',
                    subtitle: 'Посмотреть исходный код на GitHub',
                    onTap: () {},
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildSectionHeader(String title) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(16, 24, 16, 8),
      child: Text(
        title,
        style: const TextStyle(
          color: AppTheme.accent,
          fontSize: 14,
          fontWeight: FontWeight.w600,
        ),
      ),
    );
  }

  Widget _buildSettingTile({
    required IconData icon,
    required String title,
    required String subtitle,
    Widget? trailing,
    VoidCallback? onTap,
  }) {
    return ListTile(
      leading: Icon(icon, color: AppTheme.primaryText),
      title: Text(title),
      subtitle: Text(subtitle, style: Theme.of(context).textTheme.bodySmall),
      trailing:
          trailing ??
          const Icon(Icons.chevron_right, color: AppTheme.secondaryText),
      onTap: onTap,
    );
  }

  void _showClearDataDialog() {
    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        backgroundColor: AppTheme.surface,
        title: const Text('Очистить историю?'),
        content: const Text(
          'Это действие удалит все данные о просмотренных фильмах и не может быть отменено.',
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context),
            child: const Text('Отмена'),
          ),
          TextButton(
            onPressed: () {
              Navigator.pop(context);
              ScaffoldMessenger.of(
                context,
              ).showSnackBar(const SnackBar(content: Text('История очищена')));
            },
            child: const Text(
              'Очистить',
              style: TextStyle(color: AppTheme.error),
            ),
          ),
        ],
      ),
    );
  }

  void _showClearFavoritesDialog() {
    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        backgroundColor: AppTheme.surface,
        title: const Text('Очистить избранное?'),
        content: const Text(
          'Это действие удалит все фильмы из избранного и не может быть отменено.',
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context),
            child: const Text('Отмена'),
          ),
          TextButton(
            onPressed: () {
              Navigator.pop(context);
              ScaffoldMessenger.of(context).showSnackBar(
                const SnackBar(content: Text('Избранное очищено')),
              );
            },
            child: const Text(
              'Очистить',
              style: TextStyle(color: AppTheme.error),
            ),
          ),
        ],
      ),
    );
  }
}
