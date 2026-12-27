import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../core/network/dio_provider.dart';
import '../domain/my_class.dart';

final myClassesProvider =
    FutureProvider.autoDispose<List<MyClass>>((ref) async {
  final response =
      await ref.watch(dioProvider).get<List<dynamic>>('my-academics/');
  return [
    for (final item in response.data!)
      MyClass.fromJson(item as Map<String, dynamic>),
  ];
});