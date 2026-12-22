import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:mobile_app_fathima/main.dart';

void main() {
  testWidgets('Admin mobile app login and bottom tab navigation',
      (WidgetTester tester) async {
    await tester.pumpWidget(const FathimaAdminMobileApp());

    expect(find.text('FATHIMA LADIS'), findsOneWidget);
    expect(find.text('Sign In to Mobile Admin'), findsOneWidget);

    await tester.tap(find.text('Sign In to Mobile Admin'));
    await tester.pumpAndSettle();

    expect(find.text('Fathima Admin'), findsOneWidget);
    expect(find.text('Orders'), findsOneWidget);
    expect(find.text('Catalog'), findsOneWidget);
    expect(find.text('Alerts'), findsOneWidget);
    expect(find.text('More'), findsOneWidget);

    await tester.tap(find.text('Orders'));
    await tester.pumpAndSettle();
    expect(find.text('FLC-2026-8419'), findsOneWidget);

    await tester.tap(find.text('More'));
    await tester.pumpAndSettle();
    expect(find.text('Returns & Exchanges'), findsOneWidget);
    expect(find.text('Payments & COD'), findsOneWidget);
  });
}
