from django.core.exceptions import ValidationError as DjangoValidationError
from django.db import IntegrityError, transaction
from django.db.models import ProtectedError
from rest_framework import viewsets
from rest_framework.exceptions import ValidationError
from rest_framework.permissions import SAFE_METHODS, BasePermission

from apps.accounts.models import User

from . import serializers as s
from .scopes import scoped


class AcademicPermission(BasePermission):
    def has_permission(self, request, view):
        user = request.user
        if not (user.is_authenticated and user.institution_id):
            return False
        return request.method in SAFE_METHODS or user.role in view.write_roles


class ScopedViewSet(viewsets.ModelViewSet):
    permission_classes = [AcademicPermission]
    write_roles = ("ADMIN", "DEAN")
    filters = ()
    institution_owned = False

    def get_queryset(self):
        records = scoped(self.serializer_class.Meta.model, self.request.user)
        try:
            for name in self.filters:
                value = self.request.query_params.get(name)
                if value:
                    records = records.filter(**{name: value})
        except (ValueError, DjangoValidationError):
            raise ValidationError("Invalid filter value.")
        return records.order_by("created_at")

    def save(self, serializer, **extra):
        try:
            with transaction.atomic():
                serializer.save(**extra)
        except IntegrityError:
            raise ValidationError("This record already exists.")

    def perform_create(self, serializer):
        extra = {}
        if self.institution_owned:
            extra["institution"] = self.request.user.institution
        self.save(serializer, **extra)

    def perform_update(self, serializer):
        self.save(serializer)

    def perform_destroy(self, instance):
        try:
            instance.delete()
        except ProtectedError:
            raise ValidationError("This record is in use and cannot be deleted.")


class DepartmentViewSet(ScopedViewSet):
    serializer_class = s.DepartmentSerializer
    write_roles = ("ADMIN",)
    institution_owned = True


class DeanAssignmentViewSet(ScopedViewSet):
    serializer_class = s.DeanAssignmentSerializer
    write_roles = ("ADMIN",)


class SessionViewSet(ScopedViewSet):
    serializer_class = s.SessionSerializer
    write_roles = ("ADMIN",)
    institution_owned = True


class CourseViewSet(ScopedViewSet):
    serializer_class = s.CourseSerializer
    filters = ("department",)


class ClassViewSet(ScopedViewSet):
    serializer_class = s.ClassSerializer
    filters = ("course", "session")


class SubjectViewSet(ScopedViewSet):
    serializer_class = s.SubjectSerializer
    filters = ("course", "semester")


class TopicViewSet(ScopedViewSet):
    serializer_class = s.TopicSerializer
    filters = ("subject",)


class EnrollmentViewSet(ScopedViewSet):
    serializer_class = s.EnrollmentSerializer
    filters = ("class_group", "student")


class TeachingViewSet(ScopedViewSet):
    serializer_class = s.TeachingSerializer
    filters = ("class_group", "teacher", "subject")


class PeopleViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = s.PersonSerializer
    permission_classes = [AcademicPermission]
    write_roles = ()

    def get_queryset(self):
        user = self.request.user
        if user.role not in ("ADMIN", "DEAN"):
            return User.objects.none()
        people = User.objects.filter(institution=user.institution_id, status="ACTIVE")
        role = self.request.query_params.get("role")
        if role:
            people = people.filter(role=role.upper())
        return people.order_by("email")