import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'core/theme.dart';
import 'screens/splash_screen.dart';

void main() {
  runApp(const ProviderScope(child: LanguageBoxApp()));
}

class LanguageBoxApp extends StatelessWidget {
  const LanguageBoxApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'LanguageBox',
      debugShowCheckedModeBanner: false,
      theme: AppTheme.lightTheme,
      home: const SplashScreen(),
    );
  }
}
