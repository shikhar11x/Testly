import 'package:material_ui/material_ui.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../config/theme/theme_mode_provider.dart';

class ThemeToggleButton extends ConsumerWidget {
  const ThemeToggleButton({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final brightness = Theme.of(context).brightness;
    return IconButton(
      tooltip: 'Toggle theme',
      icon: Icon(
        brightness == Brightness.dark ? Icons.light_mode : Icons.dark_mode,
      ),
      onPressed: () => ref.read(themeModeProvider.notifier).toggle(brightness),
    );
  }
}