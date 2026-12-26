import 'package:material_ui/material_ui.dart';
import 'package:go_router/go_router.dart';

import '../../../config/theme/app_colors.dart';
import '../../../shared/widgets/brand_mark.dart';
import '../../../shared/widgets/fade_slide_in.dart';
import '../../../shared/widgets/page_body.dart';
import '../../../shared/widgets/theme_toggle_button.dart';
import 'widgets/feature_tile.dart';
import 'widgets/hero_card.dart';

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Row(
          children: [BrandMark(), SizedBox(width: 12), Text('Testly')],
        ),
        actions: const [ThemeToggleButton()],
      ),
      body: PageBody(
        child: Column(
          children: [
            const FadeSlideIn(child: HeroCard()),
            const SizedBox(height: 20),
            const FadeSlideIn(
              delayMs: 120,
              child: FeatureTile(
                icon: Icons.quiz_rounded,
                title: 'Assessments',
                subtitle: 'Timed exams with auto-save',
                color: AppColors.primary,
              ),
            ),
            const SizedBox(height: 12),
            const FadeSlideIn(
              delayMs: 240,
              child: FeatureTile(
                icon: Icons.insights_rounded,
                title: 'Progress',
                subtitle: 'Subject-wise performance',
                color: AppColors.teal,
              ),
            ),
            const SizedBox(height: 12),
            const FadeSlideIn(
              delayMs: 360,
              child: FeatureTile(
                icon: Icons.auto_awesome_rounded,
                title: 'Adaptive practice',
                subtitle: 'Coming with AI features',
                color: AppColors.warning,
              ),
            ),
            const SizedBox(height: 24),
            FadeSlideIn(
              delayMs: 480,
              child: FilledButton.icon(
                onPressed: () => context.go('/status'),
                icon: const Icon(Icons.monitor_heart_rounded),
                label: const Text('Check system status'),
              ),
            ),
          ],
        ),
      ),
    );
  }
}