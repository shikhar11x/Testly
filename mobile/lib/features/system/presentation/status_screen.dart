import 'package:material_ui/material_ui.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../shared/widgets/fade_slide_in.dart';
import '../../../shared/widgets/page_body.dart';
import 'health_provider.dart';
import 'widgets/health_card.dart';
import 'widgets/status_banner.dart';

class StatusScreen extends ConsumerWidget {
  const StatusScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final health = ref.watch(healthProvider);
    return Scaffold(
      appBar: AppBar(title: const Text('System status')),
      body: PageBody(
        child: health.when(
          skipLoadingOnRefresh: false,
          loading: () => const Center(child: CircularProgressIndicator()),
          error: (error, stack) => Column(
            children: [
              const StatusBanner(healthy: false),
              const SizedBox(height: 16),
              const Text('Could not reach the server.'),
              const SizedBox(height: 16),
              FilledButton(
                onPressed: () => ref.invalidate(healthProvider),
                child: const Text('Retry'),
              ),
            ],
          ),
          data: (value) {
            final api = value.status == 'ok';
            final database = value.database == 'ok';
            return Column(
              children: [
                FadeSlideIn(child: StatusBanner(healthy: api && database)),
                const SizedBox(height: 16),
                FadeSlideIn(
                  delayMs: 120,
                  child: HealthCard(
                    title: 'API',
                    icon: Icons.cloud_rounded,
                    healthy: api,
                  ),
                ),
                const SizedBox(height: 12),
                FadeSlideIn(
                  delayMs: 240,
                  child: HealthCard(
                    title: 'Database',
                    icon: Icons.storage_rounded,
                    healthy: database,
                  ),
                ),
              ],
            );
          },
        ),
      ),
    );
  }
}