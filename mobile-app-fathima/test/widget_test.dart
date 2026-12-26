import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:mobile_app_fathima/main.dart';

void main() {
  testWidgets('Admin mobile app login, 5 tabs, and finalized module hub',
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
    expect(find.text('#FLC-2026-8419'), findsOneWidget);
    expect(find.textContaining('History ('), findsOneWidget);

    await tester.tap(find.text('Catalog'));
    await tester.pumpAndSettle();
    expect(find.text('Products'), findsOneWidget);
    expect(find.text('Stock'), findsOneWidget);

    await tester.tap(find.text('More'));
    await tester.pumpAndSettle();
    expect(find.text('Order History'), findsOneWidget);
    expect(find.text('Returns & Exchanges'), findsOneWidget);

    await tester.scrollUntilVisible(
      find.text('Invoices & Billing'),
      250,
      scrollable: find.byType(Scrollable).first,
    );
    expect(find.text('Invoices & Billing'), findsOneWidget);
    expect(find.text('Shipping Charges'), findsOneWidget);
    expect(find.text('Website Settings'), findsOneWidget);
  });
}
