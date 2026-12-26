import 'package:dio/dio.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../config/env.dart';
import '../storage/token_storage.dart';
import 'auth_interceptor.dart';

final sessionExpiredProvider =
    NotifierProvider<SessionExpired, int>(SessionExpired.new);

class SessionExpired extends Notifier<int> {
  @override
  int build() => 0;

  void notify() => state++;
}

final dioProvider = Provider<Dio>((ref) {
  final options = BaseOptions(
    baseUrl: Env.apiBaseUrl,
    connectTimeout: const Duration(seconds: 8),
    receiveTimeout: const Duration(seconds: 8),
  );
  final plain = Dio(options);
  final dio = Dio(options);
  dio.interceptors.add(
    AuthInterceptor(
      ref.watch(tokenStorageProvider),
      plain,
      () => ref.read(sessionExpiredProvider.notifier).notify(),
    ),
  );
  ref.onDispose(() {
    dio.close();
    plain.close();
  });
  return dio;
});