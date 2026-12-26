import 'package:dio/dio.dart';

import '../storage/token_storage.dart';

class AuthInterceptor extends QueuedInterceptor {
  AuthInterceptor(this._storage, this._plain, this._onExpired);

  final TokenStorage _storage;
  final Dio _plain;
  final void Function() _onExpired;

  @override
  void onRequest(RequestOptions options, RequestInterceptorHandler handler) {
    final access = _storage.access;
    if (access != null && !options.path.startsWith('auth/')) {
      options.headers['Authorization'] = 'Bearer $access';
    }
    handler.next(options);
  }

  @override
  Future<void> onError(
    DioException err,
    ErrorInterceptorHandler handler,
  ) async {
    final options = err.requestOptions;
    if (err.response?.statusCode != 401 || options.path.startsWith('auth/')) {
      return handler.next(err);
    }
    try {
      final sent = options.headers['Authorization'];
      final current = _storage.access;
      if (current == null || sent == 'Bearer $current') {
        if (!await _refresh()) return handler.next(err);
      }
      options.headers['Authorization'] = 'Bearer ${_storage.access}';
      handler.resolve(await _plain.fetch(options));
    } on DioException catch (error) {
      if (error.response?.statusCode == 401) await _expire();
      handler.next(error);
    }
  }

  Future<bool> _refresh() async {
    final refresh = await _storage.readRefresh();
    if (refresh == null) {
      await _expire();
      return false;
    }
    final response = await _plain.post<Map<String, dynamic>>(
      'auth/refresh/',
      data: {'refresh': refresh},
    );
    await _storage.save(
      response.data!['access'] as String,
      response.data!['refresh'] as String,
    );
    return true;
  }

  Future<void> _expire() async {
    await _storage.clear();
    _onExpired();
  }
}