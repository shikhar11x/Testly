import 'package:material_ui/material_ui.dart';

import '../../../../shared/widgets/brand_mark.dart';
import '../../../../shared/widgets/fade_slide_in.dart';
import '../../../../shared/widgets/floating_3d.dart';
import '../../../../shared/widgets/page_body.dart';
import '../../../../shared/widgets/theme_toggle_button.dart';

class AuthScaffold extends StatelessWidget {
  const AuthScaffold({super.key, required this.title, required this.children});

  final String title;
  final List<Widget> children;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(actions: const [ThemeToggleButton()]),
      body: PageBody(
        child: FadeSlideIn(
          child: Column(
            children: [
              const Floating3D(child: BrandMark(size: 72)),
              const SizedBox(height: 16),
              Text(title, style: Theme.of(context).textTheme.headlineSmall),
              const SizedBox(height: 20),
              Card(
                child: Padding(
                  padding: const EdgeInsets.all(20),
                  child: Column(children: children),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}