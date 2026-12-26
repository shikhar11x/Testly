String? requiredField(String? value) =>
    (value == null || value.trim().isEmpty) ? 'Required' : null;

String? emailField(String? value) =>
    RegExp(r'^\S+@\S+\.\S+$').hasMatch(value?.trim() ?? '')
        ? null
        : 'Enter a valid email';

String? passwordField(String? value) =>
    (value?.length ?? 0) >= 8 ? null : 'At least 8 characters';