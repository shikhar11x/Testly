import 'package:material_ui/material_ui.dart';

import '../../../../config/theme/app_colors.dart';
import '../../../../shared/widgets/status_pill.dart';
import '../../../../shared/widgets/tilt_card.dart';

class HealthCard extends StatelessWidget {
  const HealthCard({
    super.key,
    required this.title,
    required this.icon,
    required this.healthy,
  });

  final String title;
  final IconData icon;
  final bool healthy;

  @override
  Widget build(BuildContext context) {
    final scheme = Theme.of(context).colorScheme;
    final color = healthy ? AppColors.success : scheme.error;
    return TiltCard(
      child: Card(
        child: ListTile(
          contentPadding: const EdgeInsets.all(18),
          leading: Icon(icon, color: scheme.primary, size: 28),
          title: Text(title, style: const TextStyle(fontWeight: FontWeight.w700)),
          trailing: StatusPill(
            label: healthy ? 'Operational' : 'Unavailable',
            color: color,
          ),
        ),
      ),
    );
  }
}