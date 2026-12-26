import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:material_ui/material_ui.dart';

import '../../../../core/network/api_error.dart';
import '../auth_controller.dart';
import '../validators.dart';
import '../widgets/app_text_field.dart';
import '../widgets/auth_scaffold.dart';
import '../widgets/submit_button.dart';

class LoginScreen extends ConsumerStatefulWidget {
  const LoginScreen({super.key});

  @override
  ConsumerState<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends ConsumerState<LoginScreen> {
  final _form = GlobalKey<FormState>();
  final _email = TextEditingController();
  final _password = TextEditingController();
  bool _busy = false;

  @override
  void dispose() {
    _email.dispose();
    _password.dispose();
    super.dispose();
  }

  Future<void> _submit() async {
    if (!_form.currentState!.validate()) return;
    setState(() => _busy = true);
    try {
      await ref
          .read(authProvider.notifier)
          .login(_email.text.trim(), _password.text);
    } catch (error) {
      if (!mounted) return;
      ScaffoldMessenger.of(context)
          .showSnackBar(SnackBar(content: Text(apiError(error))));
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return AuthScaffold(
      title: 'Welcome back',
      children: [
        Form(
          key: _form,
          child: Column(
            children: [
              AppTextField(
                controller: _email,
                label: 'Email',
                validator: emailField,
                keyboardType: TextInputType.emailAddress,
              ),
              AppTextField(
                controller: _password,
                label: 'Password',
                validator: requiredField,
                obscure: true,
              ),
            ],
          ),
        ),
        SubmitButton(label: 'Sign in', busy: _busy, onPressed: _submit),
        TextButton(
          onPressed: () => context.push('/forgot'),
          child: const Text('Forgot password?'),
        ),
        TextButton(
          onPressed: () => context.push('/register'),
          child: const Text('Create student account'),
        ),
        TextButton(
          onPressed: () => context.push('/status'),
          child: const Text('System status'),
        ),
      ],
    );
  }
}