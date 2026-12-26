import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';

final tokenStorageProvider = Provider((ref) => TokenStorage());

class TokenStorage {
  static const _key = 'refresh_token';
  final _secure = const FlutterSecureStorage();

  String? access;

  Future<String?> readRefresh() => _secure.read(key: _key);

  Future<void> save(String newAccess, String refresh) async {
    access = newAccess;
    await _secure.write(key: _key, value: refresh);
  }

  Future<void> clear() async {
    access = null;
    await _secure.delete(key: _key);
  }
}