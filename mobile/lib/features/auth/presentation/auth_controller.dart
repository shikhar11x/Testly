import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../core/network/dio_provider.dart';
import '../data/auth_repository.dart';
import '../domain/app_user.dart';

final authProvider =
    AsyncNotifierProvider<AuthController, AppUser?>(AuthController.new);

class AuthController extends AsyncNotifier<AppUser?> {
  AuthRepository get _repository => ref.read(authRepositoryProvider);

  @override
  Future<AppUser?> build() {
    ref.listen(sessionExpiredProvider, (_, _) {
      state = const AsyncData(null);
    });
    return _repository.restore();
  }

  Future<void> login(String email, String password) async {
    state = AsyncData(await _repository.login(email, password));
  }

  Future<void> updateProfile(Map<String, String> fields) async {
    state = AsyncData(await _repository.updateMe(fields));
  }

  Future<void> logout() async {
    await _repository.logout();
    state = const AsyncData(null);
  }
}