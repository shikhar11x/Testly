import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:material_ui/material_ui.dart';

import '../../../../core/network/api_error.dart';
import '../../data/auth_repository.dart';
import '../validators.dart';
import '../widgets/app_text_field.dart';
import '../widgets/auth_scaffold.dart';
import '../widgets/submit_button.dart';

class RegisterScreen extends ConsumerStatefulWidget {
  const RegisterScreen({super.key});

  @override
  ConsumerState<RegisterScreen> createState() => _RegisterScreenState();
}

class _RegisterScreenState extends ConsumerState<RegisterScreen> {
  final _form = GlobalKey<FormState>();
  final _code = TextEditingController();
  final _first = TextEditingController();
  final _last = TextEditingController();
  final _email = TextEditingController();
  final _password = TextEditingController();
  bool _busy = false;

  @override
  void dispose() {
    for (final c in [_code, _first, _last, _email, _password]) {
      c.dispose();
    }
    super.dispose();
  }

  Future<void> _submit() async {
    if (!_form.currentState!.validate()) return;
    setState(() => _busy = true);
    final messenger = ScaffoldMessenger.of(context);
    try {
      await ref.read(authRepositoryProvider).register({
        'institution_code': _code.text.trim(),
        'first_name': _first.text.trim(),
        'last_name': _last.text.trim(),
        'email': _email.text.trim(),
        'password': _password.text,
      });
      messenger.showSnackBar(
        const SnackBar(content: Text('Registered. Wait for admin approval.')),
      );
      if (mounted) context.pop();
    } catch (error) {
      messenger.showSnackBar(SnackBar(content: Text(apiError(error))));
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return AuthScaffold(
      title: 'Create account',
      children: [
        Form(
          key: _form,
          child: Column(
            children: [
              AppTextField(
                controller: _code,
                label: 'Institution code',
                validator: requiredField,
              ),
              AppTextField(
                controller: _first,
                label: 'First name',
                validator: requiredField,
              ),
              AppTextField(controller: _last, label: 'Last name'),
              AppTextField(
                controller: _email,
                label: 'Email',
                validator: emailField,
                keyboardType: TextInputType.emailAddress,
              ),
              AppTextField(
                controller: _password,
                label: 'Password',
                validator: passwordField,
                obscure: true,
              ),
            ],
          ),
        ),
        SubmitButton(label: 'Register', busy: _busy, onPressed: _submit),
      ],
    );
  }
}