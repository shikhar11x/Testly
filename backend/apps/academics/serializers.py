from rest_framework import serializers

from apps.accounts.models import User
from apps.institutions.models import DeanAssignment, Department

from .models import (
    AcademicSession,
    ClassGroup,
    Course,
    Enrollment,
    Subject,
    TeachingAssignment,
    Topic,
)
from .scopes import SCOPES, scoped


class ScopedSerializer(serializers.ModelSerializer):
    """Related IDs must be inside the caller's own scope."""

    def get_fields(self):
        fields = super().get_fields()
        user = self.context["request"].user
        for field in fields.values():
            if not isinstance(field, serializers.PrimaryKeyRelatedField):
                continue
            if field.read_only:
                continue
            model = field.queryset.model
            if model is User:
                field.queryset = User.objects.filter(
                    institution=user.institution_id, status="ACTIVE"
                )
            elif model in SCOPES:
                field.queryset = scoped(model, user)
        return fields

    def value(self, attrs, name):
        return attrs.get(name, getattr(self.instance, name, None))


class DepartmentSerializer(ScopedSerializer):
    class Meta:
        model = Department
        fields = ["id", "name", "code"]


class DeanAssignmentSerializer(ScopedSerializer):
    class Meta:
        model = DeanAssignment
        fields = ["id", "user", "department"]

    def validate_user(self, user):
        if user.role != "DEAN":
            raise serializers.ValidationError("User must be a dean.")
        return user


class SessionSerializer(ScopedSerializer):
    class Meta:
        model = AcademicSession
        fields = ["id", "name", "start_date", "end_date"]

    def validate(self, attrs):
        if self.value(attrs, "end_date") <= self.value(attrs, "start_date"):
            raise serializers.ValidationError("End date must be after start date.")
        return attrs


class CourseSerializer(ScopedSerializer):
    class Meta:
        model = Course
        fields = ["id", "department", "name", "code"]


class ClassSerializer(ScopedSerializer):
    class Meta:
        model = ClassGroup
        fields = ["id", "course", "session", "section", "semester"]


class SubjectSerializer(ScopedSerializer):
    class Meta:
        model = Subject
        fields = ["id", "course", "semester", "name", "code"]


class TopicSerializer(ScopedSerializer):
    class Meta:
        model = Topic
        fields = ["id", "subject", "name"]


class EnrollmentSerializer(ScopedSerializer):
    class Meta:
        model = Enrollment
        fields = ["id", "student", "class_group"]

    def validate_student(self, user):
        if user.role != "STUDENT":
            raise serializers.ValidationError("User must be a student.")
        return user


class TeachingSerializer(ScopedSerializer):
    class Meta:
        model = TeachingAssignment
        fields = ["id", "teacher", "class_group", "subject"]

    def validate_teacher(self, user):
        if user.role not in ("TEACHER", "DEAN"):
            raise serializers.ValidationError("User must be a teacher or dean.")
        return user

    def validate(self, attrs):
        group = self.value(attrs, "class_group")
        subject = self.value(attrs, "subject")
        if (subject.course_id, subject.semester) != (group.course_id, group.semester):
            raise serializers.ValidationError(
                "Subject does not belong to this class's course and semester."
            )
        return attrs


class PersonSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "email", "first_name", "last_name", "role"]