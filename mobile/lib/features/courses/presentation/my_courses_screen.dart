import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

import '../../../core/network/api_error.dart';
import '../../../shared/widgets/fade_slide_in.dart';
import '../../../shared/widgets/page_body.dart';
import '../data/courses_repository.dart';
import 'widgets/class_card.dart';

class MyCoursesScreen extends ConsumerWidget {
  const MyCoursesScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final classes = ref.watch(myClassesProvider);
    return Scaffold(
      appBar: AppBar(
        title: const Text('My classes'),
        actions: [
          IconButton(
            tooltip: 'Refresh',
            icon: const Icon(Icons.refresh_rounded),
            onPressed: () => ref.invalidate(myClassesProvider),
          ),
        ],
      ),
      body: PageBody(
        child: classes.when(
          loading: () => const CircularProgressIndicator(),
          error: (error, _) => Text(apiError(error)),
          data: (items) => items.isEmpty
              ? const Text('No classes assigned yet.')
              : Column(
                  children: [
                    for (var i = 0; i < items.length; i++)
                      Padding(
                        padding: const EdgeInsets.only(bottom: 12),
                        child: FadeSlideIn(
                          delayMs: i * 120,
                          child: ClassCard(item: items[i]),
                        ),
                      ),
                  ],
                ),
        ),
      ),
    );
  }
}