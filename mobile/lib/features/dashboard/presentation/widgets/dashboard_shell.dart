import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:material_ui/material_ui.dart';

import '../../../../shared/widgets/brand_mark.dart';
import '../../../../shared/widgets/fade_slide_in.dart';
import '../../../../shared/widgets/page_body.dart';
import '../../../../shared/widgets/theme_toggle_button.dart';
import '../../../auth/presentation/auth_controller.dart';

class DashboardShell extends ConsumerWidget {
  const DashboardShell({super.key, required this.children});

  final List<Widget> children;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    return Scaffold(
      appBar: AppBar(
        title: const Row(
          children: [BrandMark(), SizedBox(width: 12), Text('Testly')],
        ),
        actions: [
          const ThemeToggleButton(),
          IconButton(
            tooltip: 'Profile',
            icon: const Icon(Icons.person_rounded),
            onPressed: () => context.push('/profile'),
          ),
          IconButton(
            tooltip: 'Sign out',
            icon: const Icon(Icons.logout_rounded),
            onPressed: () => ref.read(authProvider.notifier).logout(),
          ),
        ],
      ),
      body: PageBody(
        child: Column(
          children: [
            for (var i = 0; i < children.length; i++)
              Padding(
                padding: const EdgeInsets.only(bottom: 12),
                child: FadeSlideIn(delayMs: i * 100, child: children[i]),
              ),
          ],
        ),
      ),
    );
  }
}