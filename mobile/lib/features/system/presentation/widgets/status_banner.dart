import 'package:material_ui/material_ui.dart';

import '../../../../config/theme/app_colors.dart';

class StatusBanner extends StatelessWidget {
  const StatusBanner({super.key, required this.healthy});

  final bool healthy;

  @override
  Widget build(BuildContext context) {
    return Container(
      width: double.infinity,
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        color: AppColors.ink,
        borderRadius: BorderRadius.circular(18),
      ),
      child: Row(
        children: [
          Icon(
            Icons.circle,
            size: 12,
            color: healthy ? const Color(0xFF34D399) : const Color(0xFFF87171),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Text(
              healthy ? 'All systems operational' : 'Some services are down',
              style: const TextStyle(
                color: Colors.white,
                fontWeight: FontWeight.w700,
              ),
            ),
          ),
        ],
      ),
    );
  }
}