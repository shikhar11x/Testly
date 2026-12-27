import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:testly/features/courses/data/courses_repository.dart';
import 'package:testly/features/courses/domain/my_class.dart';
import 'package:testly/features/courses/presentation/my_courses_screen.dart';

void main() {
  testWidgets('shows class and subjects', (tester) async {
    await tester.pumpWidget(
      ProviderScope(
        overrides: [
          myClassesProvider.overrideWith(
            (ref) async => const [
              MyClass(
                course: 'B.Tech CSE',
                session: '2026-27',
                semester: 7,
                section: 'C',
                subjects: ['DevOps'],
              ),
            ],
          ),
        ],
        child: const MaterialApp(home: MyCoursesScreen()),
      ),
    );
    await tester.pumpAndSettle();
    expect(find.text('B.Tech CSE'), findsOneWidget);
    expect(find.text('DevOps'), findsOneWidget);
  });
}