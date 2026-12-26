import 'package:dio/dio.dart';

String apiError(Object error) {
  if (error is! DioException) return 'Something went wrong.';
  if (error.response?.statusCode == 429) {
    return 'Too many attempts. Try again in a minute.';
  }
  final data = error.response?.data;
  if (data is Map && data.isNotEmpty) {
    final value = data['detail'] ?? data.values.first;
    return value is List ? value.first.toString() : value.toString();
  }
  return 'Could not reach the server.';
}