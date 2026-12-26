import 'package:material_ui/material_ui.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import 'app.dart';

void main() {
  runApp(ProviderScope(retry: (count, error) => null, child: const TestlyApp()));
}