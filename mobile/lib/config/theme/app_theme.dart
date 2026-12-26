import 'package:material_ui/material_ui.dart';

import 'app_colors.dart';

class AppTheme {
  static final light = _build(Brightness.light);
  static final dark = _build(Brightness.dark);

  static ThemeData _build(Brightness brightness) {
    final isDark = brightness == Brightness.dark;
    final scheme = ColorScheme.fromSeed(
      seedColor: AppColors.primary,
      brightness: brightness,
    ).copyWith(
      primary: isDark ? const Color(0xFF818CF8) : AppColors.primary,
      onPrimary: isDark ? AppColors.ink : Colors.white,
      surface: isDark ? const Color(0xFF0F1222) : const Color(0xFFF4F5FB),
      onSurface: isDark ? const Color(0xFFEDEEFA) : AppColors.ink,
      surfaceContainerLow: isDark ? const Color(0xFF181C31) : Colors.white,
      outlineVariant:
          isDark ? const Color(0xFF2A2F4A) : const Color(0xFFE5E7F0),
    );

    return ThemeData(
      colorScheme: scheme,
      scaffoldBackgroundColor: scheme.surface,
      appBarTheme: AppBarTheme(
        backgroundColor: scheme.surfaceContainerLow,
        surfaceTintColor: Colors.transparent,
        titleTextStyle: TextStyle(
          color: scheme.onSurface,
          fontSize: 20,
          fontWeight: FontWeight.w700,
        ),
      ),
      cardTheme: CardThemeData(
        margin: EdgeInsets.zero,
        elevation: isDark ? 0 : 6,
        shadowColor: AppColors.primary.withValues(alpha: 0.12),
        color: scheme.surfaceContainerLow,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(18),
          side: BorderSide(color: scheme.outlineVariant),
        ),
      ),
      filledButtonTheme: FilledButtonThemeData(
        style: FilledButton.styleFrom(
          minimumSize: const Size.fromHeight(52),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(14),
          ),
        ),
      ),
    );
  }
}