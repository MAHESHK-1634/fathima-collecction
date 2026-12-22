import 'package:flutter/material.dart';
import 'screens/auth/login_screen.dart';
import 'screens/shell/admin_shell.dart';
import 'state/admin_store.dart';
import 'theme/app_theme.dart';

void main() {
  runApp(const FathimaAdminMobileApp());
}

class FathimaAdminMobileApp extends StatefulWidget {
  const FathimaAdminMobileApp({super.key});

  @override
  State<FathimaAdminMobileApp> createState() => _FathimaAdminMobileAppState();
}

class _FathimaAdminMobileAppState extends State<FathimaAdminMobileApp> {
  final AdminStore _store = AdminStore();

  @override
  void dispose() {
    _store.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return AdminScope(
      store: _store,
      child: MaterialApp(
        title: 'Fathima Ladis Admin',
        debugShowCheckedModeBanner: false,
        theme: AppTheme.lightTheme,
        home: AnimatedBuilder(
          animation: _store,
          builder: (_, __) =>
              _store.isLoggedIn ? const AdminShell() : const LoginScreen(),
        ),
      ),
    );
  }
}
