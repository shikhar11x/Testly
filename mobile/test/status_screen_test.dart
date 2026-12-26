import 'package:material_ui/material_ui.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:testly/features/system/domain/health_status.dart';
import 'package:testly/features/system/presentation/health_provider.dart';
import 'package:testly/features/system/presentation/status_screen.dart';

Widget buildScreen(Future<HealthStatus> Function() load) {
  return ProviderScope(
    retry: (count, error) => null,
    overrides: [healthProvider.overrideWith((ref) => load())],
    child: const MaterialApp(home: StatusScreen()),
  );
}

void main() {
  testWidgets('shows healthy services', (tester) async {
    await tester.pumpWidget(
      buildScreen(() async => const HealthStatus(status: 'ok', database: 'ok')),
    );
    await tester.pumpAndSettle();
    expect(find.text('Operational'), findsNWidgets(2));
  });

  testWidgets('offers retry on failure', (tester) async {
    await tester.pumpWidget(
      buildScreen(() async => throw Exception('offline')),
    );
    await tester.pumpAndSettle();
    expect(find.text('Retry'), findsOneWidget);
  });
}