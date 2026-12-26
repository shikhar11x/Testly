import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

import '../../../core/network/api_error.dart';
import '../../../shared/widgets/page_body.dart';
import '../../auth/presentation/auth_controller.dart';
import '../../auth/presentation/validators.dart';
import '../../auth/presentation/widgets/app_text_field.dart';
import '../../auth/presentation/widgets/submit_button.dart';

class ProfileScreen extends ConsumerStatefulWidget {
  const ProfileScreen({super.key});

  @override
  ConsumerState<ProfileScreen> createState() => _ProfileScreenState();
}

class _ProfileScreenState extends ConsumerState<ProfileScreen> {
  final _form = GlobalKey<FormState>();
  late final _user = ref.read(authProvider).value;
  late final _first = TextEditingController(text: _user?.firstName);
  late final _last = TextEditingController(text: _user?.lastName);
  late final _phone = TextEditingController(text: _user?.phone);
  bool _busy = false;

  @override
  void dispose() {
    _first.dispose();
    _last.dispose();
    _phone.dispose();
    super.dispose();
  }

  Future<void> _save() async {
    if (!_form.currentState!.validate()) return;
    setState(() => _busy = true);
    final messenger = ScaffoldMessenger.of(context);
    try {
      await ref.read(authProvider.notifier).updateProfile({
        'first_name': _first.text.trim(),
        'last_name': _last.text.trim(),
        'phone': _phone.text.trim(),
      });
      messenger.showSnackBar(const SnackBar(content: Text('Profile saved')));
    } catch (error) {
      messenger.showSnackBar(SnackBar(content: Text(apiError(error))));
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Profile')),
      body: PageBody(
        child: Form(
          key: _form,
          child: Column(
            children: [
              Text(_user?.email ?? ''),
              Text(_user?.institution ?? ''),
              const SizedBox(height: 20),
              AppTextField(
                controller: _first,
                label: 'First name',
                validator: requiredField,
              ),
              AppTextField(controller: _last, label: 'Last name'),
              AppTextField(
                controller: _phone,
                label: 'Phone',
                keyboardType: TextInputType.phone,
              ),
              SubmitButton(label: 'Save', busy: _busy, onPressed: _save),
            ],
          ),
        ),
      ),
    );
  }
}