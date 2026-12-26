import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

import '../../../../core/network/api_error.dart';
import '../../data/auth_repository.dart';
import '../validators.dart';
import '../widgets/app_text_field.dart';
import '../widgets/auth_scaffold.dart';
import '../widgets/submit_button.dart';

class ForgotPasswordScreen extends ConsumerStatefulWidget {
  const ForgotPasswordScreen({super.key});

  @override
  ConsumerState<ForgotPasswordScreen> createState() =>
      _ForgotPasswordScreenState();
}

class _ForgotPasswordScreenState extends ConsumerState<ForgotPasswordScreen> {
  final _form = GlobalKey<FormState>();
  final _email = TextEditingController();
  bool _busy = false;

  @override
  void dispose() {
    _email.dispose();
    super.dispose();
  }

  Future<void> _submit() async {
    if (!_form.currentState!.validate()) return;
    setState(() => _busy = true);
    final messenger = ScaffoldMessenger.of(context);
    try {
      await ref
          .read(authRepositoryProvider)
          .forgotPassword(_email.text.trim());
      messenger.showSnackBar(
        const SnackBar(
          content: Text('If the account exists, a reset link was sent.'),
        ),
      );
    } catch (error) {
      messenger.showSnackBar(SnackBar(content: Text(apiError(error))));
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return AuthScaffold(
      title: 'Reset password',
      children: [
        Form(
          key: _form,
          child: AppTextField(
            controller: _email,
            label: 'Email',
            validator: emailField,
            keyboardType: TextInputType.emailAddress,
          ),
        ),
        SubmitButton(label: 'Send reset link', busy: _busy, onPressed: _submit),
      ],
    );
  }
}