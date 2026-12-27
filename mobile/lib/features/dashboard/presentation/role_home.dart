import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';
import 'package:go_router/go_router.dart';

import '../../../config/theme/app_colors.dart';
import '../../auth/presentation/auth_controller.dart';
import 'widgets/dashboard_shell.dart';
import 'widgets/feature_tile.dart';
import 'widgets/hero_card.dart';

class RoleHome extends ConsumerWidget {
  const RoleHome({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final user = ref.watch(authProvider).value;
    if (user == null) return const Scaffold();

    final tiles = switch (user.role) {
      'STUDENT' => const [
        (Icons.menu_book_rounded, 'My courses'),
        (Icons.quiz_rounded, 'Examinations'),
        (Icons.insights_rounded, 'Results'),
      ],
      'TEACHER' => const [
        (Icons.groups_rounded, 'My classes'),
        (Icons.library_books_rounded, 'Question bank'),
        (Icons.fact_check_rounded, 'Evaluations'),
      ],
      _ => const <(IconData, String)>[],
    };

    return DashboardShell(
      children: [
        Text(
          'Hi, ${user.firstName.isEmpty ? user.email : user.firstName}',
          style: Theme.of(context).textTheme.headlineSmall,
        ),
        if (tiles.isEmpty)
          const Text('Dean and Admin tools are on the Testly web app.')
        else ...[
          const HeroCard(),
          for (final (icon, title) in tiles)
            FeatureTile(
              icon: icon,
              title: title,
              subtitle: title.startsWith('My ')
                  ? 'Tap to view'
                  : 'Arrives in a later phase',
              color: AppColors.primary,
              onTap: title.startsWith('My ')
                  ? () => context.push('/courses')
                  : null,
            ),
        ],
      ],
    );
  }
}
