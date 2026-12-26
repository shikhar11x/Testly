import 'package:dio/dio.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../core/network/dio_provider.dart';
import '../../../core/storage/token_storage.dart';
import '../domain/app_user.dart';

final authRepositoryProvider = Provider(
  (ref) => AuthRepository(
    ref.watch(dioProvider),
    ref.watch(tokenStorageProvider),
  ),
);

class AuthRepository {
  const AuthRepository(this._dio, this._storage);

  final Dio _dio;
  final TokenStorage _storage;

  Future<AppUser?> restore() async {
    if (await _storage.readRefresh() == null) return null;
    try {
      return await me();
    } on DioException catch (error) {
      if (error.response?.statusCode == 401) return null;
      rethrow;
    }
  }

  Future<AppUser> login(String email, String password) async {
    final response = await _dio.post<Map<String, dynamic>>(
      'auth/login/',
      data: {'email': email, 'password': password},
    );
    final data = response.data!;
    await _storage.save(data['access'] as String, data['refresh'] as String);
    return AppUser.fromJson(data['user'] as Map<String, dynamic>);
  }

  Future<void> register(Map<String, String> fields) =>
      _dio.post<void>('auth/register/', data: fields);

  Future<void> forgotPassword(String email) =>
      _dio.post<void>('auth/password/forgot/', data: {'email': email});

  Future<AppUser> me() async {
    final response = await _dio.get<Map<String, dynamic>>('me/');
    return AppUser.fromJson(response.data!);
  }

  Future<AppUser> updateMe(Map<String, String> fields) async {
    final response =
        await _dio.patch<Map<String, dynamic>>('me/', data: fields);
    return AppUser.fromJson(response.data!);
  }

  Future<void> logout() async {
    final refresh = await _storage.readRefresh();
    try {
      await _dio.post<void>('auth/logout/', data: {'refresh': refresh});
    } on DioException {
      // Offline logout still clears the device.
    } finally {
      await _storage.clear();
    }
  }
}