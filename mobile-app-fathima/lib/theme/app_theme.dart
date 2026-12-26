import 'package:flutter/material.dart';

class AppColors {
  AppColors._();

  static const Color warmCream = Color(0xFFFDF3EA);
  static const Color softPeach = Color(0xFFF6DCC6);
  static const Color terracotta = Color(0xFFD2622A);
  static const Color festiveGold = Color(0xFFE8A317);
  static const Color espresso = Color(0xFF241811);
  static const Color goldAccent = Color(0xFFF4C762);
  static const Color deepBrown = Color(0xFF7A4A22);
  static const Color charcoal = Color(0xFF1C1C1C);
  static const Color white = Color(0xFFFFFFFF);
  static const Color softBorder = Color(0xFFEFE2D5);
  static const Color lightGrey = Color(0xFFF7F7F7);
  static const Color cardBorder = Color(0xFFEAEAEA);
  static const Color successGreen = Color(0xFF2E9E5B);
  static const Color errorRed = Color(0xFFD64545);
  static const Color whatsappGreen = Color(0xFF25D366);
  static const Color mutedText = Color(0xFF6B5E55);
}

class AppTheme {
  AppTheme._();

  static ThemeData get lightTheme {
    final base = ThemeData(
      useMaterial3: true,
      colorScheme: ColorScheme.fromSeed(
        seedColor: AppColors.terracotta,
        primary: AppColors.terracotta,
        secondary: AppColors.festiveGold,
        surface: AppColors.white,
        error: AppColors.errorRed,
      ),
      scaffoldBackgroundColor: AppColors.lightGrey,
    );

    return base.copyWith(
      appBarTheme: const AppBarTheme(
        backgroundColor: AppColors.warmCream,
        foregroundColor: AppColors.charcoal,
        surfaceTintColor: Colors.transparent,
        elevation: 0,
        scrolledUnderElevation: 0,
        centerTitle: false,
        shape: Border(
          bottom: BorderSide(color: AppColors.softBorder, width: 1),
        ),
        titleTextStyle: TextStyle(
          color: AppColors.charcoal,
          fontSize: 17,
          fontWeight: FontWeight.w800,
          letterSpacing: -0.2,
        ),
      ),
      cardTheme: CardThemeData(
        color: AppColors.white,
        elevation: 0,
        margin: EdgeInsets.zero,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(18),
          side: const BorderSide(color: AppColors.cardBorder),
        ),
      ),
      chipTheme: ChipThemeData(
        backgroundColor: AppColors.white,
        selectedColor: AppColors.terracotta,
        side: const BorderSide(color: AppColors.cardBorder),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(999)),
        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
        showCheckmark: false,
      ),
      tabBarTheme: const TabBarThemeData(
        labelColor: AppColors.terracotta,
        unselectedLabelColor: AppColors.mutedText,
        indicatorColor: AppColors.terracotta,
        indicatorSize: TabBarIndicatorSize.label,
        labelStyle: TextStyle(fontWeight: FontWeight.w700, fontSize: 13),
        unselectedLabelStyle:
            TextStyle(fontWeight: FontWeight.w600, fontSize: 13),
      ),
      segmentedButtonTheme: SegmentedButtonThemeData(
        style: ButtonStyle(
          backgroundColor: WidgetStateProperty.resolveWith((states) {
            if (states.contains(WidgetState.selected)) {
              return AppColors.terracotta;
            }
            return AppColors.white;
          }),
          foregroundColor: WidgetStateProperty.resolveWith((states) {
            if (states.contains(WidgetState.selected)) {
              return AppColors.white;
            }
            return AppColors.deepBrown;
          }),
          side: WidgetStateProperty.all(
            const BorderSide(color: AppColors.softBorder),
          ),
          shape: WidgetStateProperty.all(
            RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
          ),
          textStyle: WidgetStateProperty.all(
            const TextStyle(fontWeight: FontWeight.w700, fontSize: 12.5),
          ),
        ),
      ),
      dividerTheme: const DividerThemeData(
        color: Color(0xFFF0EAE4),
        thickness: 1,
      ),
      inputDecorationTheme: InputDecorationTheme(
        filled: true,
        fillColor: AppColors.lightGrey,
        contentPadding:
            const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
        labelStyle: const TextStyle(
          fontSize: 12.5,
          color: AppColors.deepBrown,
          fontWeight: FontWeight.w600,
        ),
        hintStyle: TextStyle(
          fontSize: 13,
          color: AppColors.mutedText.withAlpha(180),
        ),
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(14),
          borderSide: const BorderSide(color: AppColors.cardBorder),
        ),
        enabledBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(14),
          borderSide: const BorderSide(color: AppColors.cardBorder),
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(14),
          borderSide: const BorderSide(color: AppColors.terracotta, width: 1.5),
        ),
      ),
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          backgroundColor: AppColors.terracotta,
          foregroundColor: AppColors.white,
          elevation: 0,
          minimumSize: const Size(44, 46),
          padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(14),
          ),
          textStyle: const TextStyle(fontWeight: FontWeight.w700, fontSize: 13.5),
        ),
      ),
      outlinedButtonTheme: OutlinedButtonThemeData(
        style: OutlinedButton.styleFrom(
          foregroundColor: AppColors.charcoal,
          minimumSize: const Size(44, 44),
          padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
          side: const BorderSide(color: AppColors.softBorder),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(14),
          ),
          textStyle: const TextStyle(fontWeight: FontWeight.w600, fontSize: 13),
        ),
      ),
    );
  }
}

String formatInr(num amount) {
  final value = amount.round();
  final str = value.abs().toString();
  if (str.length <= 3) {
    return '${value < 0 ? '-' : ''}₹$str';
  }
  final lastThree = str.substring(str.length - 3);
  final rest = str.substring(0, str.length - 3);
  final buffer = StringBuffer();
  for (int i = 0; i < rest.length; i++) {
    final posFromRight = rest.length - i;
    buffer.write(rest[i]);
    if (posFromRight > 1 && posFromRight % 2 == 1) {
      buffer.write(',');
    }
  }
  return '${value < 0 ? '-' : ''}₹$buffer,$lastThree';
}
