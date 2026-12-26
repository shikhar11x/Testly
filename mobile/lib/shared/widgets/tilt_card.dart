import 'package:material_ui/material_ui.dart';

class TiltCard extends StatefulWidget {
  const TiltCard({super.key, required this.child});

  final Widget child;

  @override
  State<TiltCard> createState() => _TiltCardState();
}

class _TiltCardState extends State<TiltCard> {
  Offset _tilt = Offset.zero;

  void _update(Offset position) {
    final size = context.size!;
    setState(() {
      _tilt = Offset(
        (position.dx / size.width - 0.5).clamp(-0.5, 0.5),
        (position.dy / size.height - 0.5).clamp(-0.5, 0.5),
      );
    });
  }

  void _reset() => setState(() => _tilt = Offset.zero);

  @override
  Widget build(BuildContext context) {
    return Listener(
      onPointerDown: (event) => _update(event.localPosition),
      onPointerMove: (event) => _update(event.localPosition),
      onPointerUp: (_) => _reset(),
      onPointerCancel: (_) => _reset(),
      child: TweenAnimationBuilder<Offset>(
        tween: Tween<Offset>(end: _tilt),
        duration: const Duration(milliseconds: 180),
        child: widget.child,
        builder: (context, tilt, child) => Transform(
          alignment: Alignment.center,
          transform: Matrix4.identity()
            ..setEntry(3, 2, 0.001)
            ..rotateX(-tilt.dy * 0.16)
            ..rotateY(tilt.dx * 0.16),
          child: child,
        ),
      ),
    );
  }
}