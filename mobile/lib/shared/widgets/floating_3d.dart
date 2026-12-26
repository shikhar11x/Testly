import 'dart:math' as math;

import 'package:material_ui/material_ui.dart';

class Floating3D extends StatefulWidget {
  const Floating3D({super.key, required this.child});

  final Widget child;

  @override
  State<Floating3D> createState() => _Floating3DState();
}

class _Floating3DState extends State<Floating3D>
    with SingleTickerProviderStateMixin {
  late final AnimationController _controller = AnimationController(
    vsync: this,
    duration: const Duration(seconds: 6),
  );

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    if (MediaQuery.disableAnimationsOf(context)) {
      _controller.stop();
    } else if (!_controller.isAnimating) {
      _controller.repeat();
    }
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return AnimatedBuilder(
      animation: _controller,
      child: widget.child,
      builder: (context, child) {
        final angle = _controller.value * 2 * math.pi;
        return Transform.translate(
          offset: Offset(0, math.sin(angle) * 6),
          child: Transform(
            alignment: Alignment.center,
            transform: Matrix4.identity()
              ..setEntry(3, 2, 0.0015)
              ..rotateY(math.sin(angle) * 0.35)
              ..rotateX(math.cos(angle) * 0.12),
            child: child,
          ),
        );
      },
    );
  }
}