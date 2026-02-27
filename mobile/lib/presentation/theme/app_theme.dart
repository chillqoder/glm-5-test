import 'package:flutter/material.dart';

class AppTheme {
  static const Color background = Color(0xFF111219);
  static const Color surface = Color(0xFF15171A);
  static const Color surfaceLight = Color(0xFF1E2026);
  static const Color primaryText = Color(0xFFE6E7EB);
  static const Color secondaryText = Color(0xFFA6A8AD);
  static const Color accent = Color(0xFF2ECC71);
  static const Color error = Color(0xFFFF6B6B);
  static const Color like = Color(0xFF2ECC71);
  static const Color dislike = Color(0xFFFF6B6B);

  static ThemeData darkTheme = ThemeData(
    useMaterial3: true,
    brightness: Brightness.dark,
    scaffoldBackgroundColor: background,
    colorScheme: const ColorScheme.dark(
      surface: surface,
      primary: accent,
      secondary: secondaryText,
      error: error,
      onSurface: primaryText,
      onPrimary: background,
    ),
    cardTheme: const CardThemeData(
      color: surface,
      elevation: 4,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.all(Radius.circular(16)),
      ),
    ),
    appBarTheme: const AppBarTheme(
      backgroundColor: background,
      foregroundColor: primaryText,
      elevation: 0,
      centerTitle: true,
      titleTextStyle: TextStyle(
        color: primaryText,
        fontSize: 20,
        fontWeight: FontWeight.w600,
      ),
    ),
    bottomNavigationBarTheme: const BottomNavigationBarThemeData(
      backgroundColor: surface,
      selectedItemColor: accent,
      unselectedItemColor: secondaryText,
      type: BottomNavigationBarType.fixed,
      elevation: 8,
    ),
    textTheme: const TextTheme(
      headlineLarge: TextStyle(
        color: primaryText,
        fontSize: 28,
        fontWeight: FontWeight.w600,
      ),
      headlineMedium: TextStyle(
        color: primaryText,
        fontSize: 22,
        fontWeight: FontWeight.w600,
      ),
      headlineSmall: TextStyle(
        color: primaryText,
        fontSize: 18,
        fontWeight: FontWeight.w600,
      ),
      bodyLarge: TextStyle(color: primaryText, fontSize: 16),
      bodyMedium: TextStyle(color: primaryText, fontSize: 14),
      bodySmall: TextStyle(color: secondaryText, fontSize: 12),
      labelLarge: TextStyle(
        color: primaryText,
        fontSize: 14,
        fontWeight: FontWeight.w600,
      ),
    ),
    chipTheme: ChipThemeData(
      backgroundColor: surfaceLight,
      selectedColor: accent.withOpacity(0.2),
      labelStyle: const TextStyle(color: primaryText),
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
    ),
    inputDecorationTheme: InputDecorationTheme(
      filled: true,
      fillColor: surface,
      border: OutlineInputBorder(
        borderRadius: BorderRadius.circular(12),
        borderSide: BorderSide.none,
      ),
      hintStyle: const TextStyle(color: secondaryText),
      contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
    ),
  );
}
