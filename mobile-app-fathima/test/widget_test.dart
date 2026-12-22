import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:mobile_app_fathima/main.dart';

void main() {
  testWidgets('Admin mobile app login, 5 tabs, and More hub workflows',
      (WidgetTester tester) async {
    await tester.pumpWidget(const FathimaAdminMobileApp());

    expect(find.text('FATHIMA LADIS'), findsOneWidget);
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

    await tester.tap(find.text('Catalog'));
    await tester.pumpAndSettle();
    expect(find.text('Products'), findsOneWidget);
    expect(find.text('Variant Stock'), findsOneWidget);

    await tester.tap(find.text('More'));
    await tester.pumpAndSettle();
    expect(find.text('Returns & Exchanges'), findsOneWidget);

    await tester.scrollUntilVisible(
      find.text('Payments & COD'),
      250,
      scrollable: find.byType(Scrollable).first,
    );
    expect(find.text('Payments & COD'), findsOneWidget);
  });
}
