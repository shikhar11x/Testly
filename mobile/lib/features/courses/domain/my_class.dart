class MyClass {
  const MyClass({
    required this.course,
    required this.session,
    required this.semester,
    required this.section,
    required this.subjects,
  });

  factory MyClass.fromJson(Map<String, dynamic> json) => MyClass(
        course: json['course'] as String,
        session: json['session'] as String,
        semester: json['semester'] as int,
        section: json['section'] as String,
        subjects: [
          for (final item in json['subjects'] as List)
            (item as Map<String, dynamic>)['name'] as String,
        ],
      );

  final String course;
  final String session;
  final int semester;
  final String section;
  final List<String> subjects;
}