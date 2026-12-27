import 'package:flutter/foundation.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../features/auth/presentation/auth_controller.dart';
import '../features/auth/presentation/screens/forgot_password_screen.dart';
import '../features/auth/presentation/screens/login_screen.dart';
import '../features/auth/presentation/screens/register_screen.dart';
import '../features/auth/presentation/screens/splash_screen.dart';
import '../features/courses/presentation/my_courses_screen.dart';
import '../features/dashboard/presentation/role_home.dart';
import '../features/profile/presentation/profile_screen.dart';
import '../features/system/presentation/status_screen.dart';

const _public = {'/login', '/register', '/forgot'};

final appRouterProvider = Provider<GoRouter>((ref) {
  final changes = ValueNotifier(0);
  ref.listen(authProvider, (_, _) => changes.value++);

  final router = GoRouter(
    refreshListenable: changes,
    redirect: (context, state) {
      final auth = ref.read(authProvider);
      final path = state.matchedLocation;
      if (path == '/status') return null;
      if (auth.isLoading || auth.hasError) {
        return path == '/splash' ? null : '/splash';
      }
      if (auth.value == null) {
        return _public.contains(path) ? null : '/login';
      }
      return _public.contains(path) || path == '/splash' ? '/' : null;
    },
    routes: [
      GoRoute(path: '/', builder: (_, _) => const RoleHome()),
      GoRoute(path: '/splash', builder: (_, _) => const SplashScreen()),
      GoRoute(path: '/login', builder: (_, _) => const LoginScreen()),
      GoRoute(path: '/register', builder: (_, _) => const RegisterScreen()),
      GoRoute(path: '/forgot', builder: (_, _) => const ForgotPasswordScreen()),
      GoRoute(path: '/profile', builder: (_, _) => const ProfileScreen()),
      GoRoute(path: '/status', builder: (_, _) => const StatusScreen()),
      GoRoute(path: '/courses', builder: (_, _) => const MyCoursesScreen()),
    ],
  );
  ref.onDispose(() {
    router.dispose();
    changes.dispose();
  });
  return router;
});
