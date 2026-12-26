class AppUser {
  const AppUser({
    required this.email,
    required this.role,
    this.firstName = '',
    this.lastName = '',
    this.phone = '',
    this.institution,
  });

  factory AppUser.fromJson(Map<String, dynamic> json) => AppUser(
        email: json['email'] as String,
        role: json['role'] as String,
        firstName: json['first_name'] as String,
        lastName: json['last_name'] as String,
        phone: json['phone'] as String,
        institution: json['institution'] as String?,
      );

  final String email;
  final String role;
  final String firstName;
  final String lastName;
  final String phone;
  final String? institution;
}