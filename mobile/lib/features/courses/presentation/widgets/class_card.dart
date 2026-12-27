import 'package:material_ui/material_ui.dart';

import '../../../../config/theme/app_colors.dart';
import '../../../../shared/widgets/status_pill.dart';
import '../../../../shared/widgets/tilt_card.dart';
import '../../domain/my_class.dart';

class ClassCard extends StatelessWidget {
  const ClassCard({super.key, required this.item});

  final MyClass item;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return TiltCard(
      child: Card(
        child: Container(
          width: double.infinity,
          padding: const EdgeInsets.all(20),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(item.course, style: theme.textTheme.titleLarge),
              Text(
                'Semester ${item.semester} · Section ${item.section} · ${item.session}',
              ),
              const SizedBox(height: 12),
              Wrap(
                spacing: 8,
                runSpacing: 8,
                children: [
                  for (final subject in item.subjects)
                    StatusPill(label: subject, color: AppColors.primary),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }
}