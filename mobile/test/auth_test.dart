import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:testly/app.dart';
import 'package:testly/features/auth/domain/app_user.dart';
import 'package:testly/features/auth/presentation/auth_controller.dart';

class FakeAuth extends AuthController {
  FakeAuth(this.user);

  final AppUser? user;

  @override
  Future<AppUser?> build() async => user;
}

Future<void> open(WidgetTester tester, AppUser? user) async {
  await tester.pumpWidget(
    ProviderScope(
      overrides: [authProvider.overrideWith(() => FakeAuth(user))],
      child: const TestlyApp(),
    ),
  );
  for (var i = 0; i < 4; i++) {
    await tester.pump(const Duration(seconds: 1));
  }
}

void main() {
  testWidgets('signed out user sees login', (tester) async {
    await open(tester, null);
    expect(find.text('Welcome back'), findsOneWidget);
  });

  testWidgets('login validates email', (tester) async {
    await open(tester, null);
    await tester.ensureVisible(find.text('Sign in'));
    await tester.tap(find.text('Sign in'));
    await tester.pump();
    expect(find.text('Enter a valid email'), findsOneWidget);
  });

  testWidgets('student sees student dashboard', (tester) async {
    await open(
      tester,
      const AppUser(email: 's@x.com', role: 'STUDENT', firstName: 'Asha'),
    );
    expect(find.text('Hi, Asha'), findsOneWidget);
    expect(find.text('My courses'), findsOneWidget);
  });
}