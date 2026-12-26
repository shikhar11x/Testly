class HealthStatus {
  const HealthStatus({required this.status, required this.database});

  factory HealthStatus.fromJson(Map<String, dynamic> json) => HealthStatus(
        status: json['status'] as String,
        database: json['database'] as String,
      );

  final String status;
  final String database;
}