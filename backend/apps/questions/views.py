from django.core.exceptions import ValidationError as DjangoValidationError
from django.db.models import F
from rest_framework import viewsets
from rest_framework.exceptions import ValidationError
from rest_framework.parsers import MultiPartParser
from rest_framework.permissions import SAFE_METHODS, BasePermission
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.academics.models import Subject
from apps.academics.scopes import scoped
from apps.academics.views import ScopedViewSet

from .importer import import_questions
from .models import Question, QuestionCategory
from .serializers import CategorySerializer, QuestionSerializer


class QuestionPermission(BasePermission):
    def has_permission(self, request, view):
        user = request.user
        if not (user.is_authenticated and user.institution_id):
            return False
        if request.method in SAFE_METHODS:
            return user.role in ("TEACHER", "DEAN", "ADMIN")
        return user.role == "TEACHER"


class QuestionViewSet(viewsets.ModelViewSet):
    serializer_class = QuestionSerializer
    permission_classes = [QuestionPermission]
    http_method_names = ["get", "post", "put", "delete", "head", "options"]

    def get_queryset(self):
        params = self.request.query_params
        records = Question.objects.filter(
            subject__in=scoped(Subject, self.request.user)
        ).prefetch_related("versions__options", "versions__test_cases")
        if self.action == "list":
            records = records.filter(is_archived=params.get("archived") == "true")
        try:
            for name in ("subject", "topic", "category", "type", "difficulty"):
                if params.get(name):
                    records = records.filter(**{name: params[name]})
        except (ValueError, DjangoValidationError):
            raise ValidationError("Invalid filter value.")
        if params.get("search"):
            records = records.filter(
                versions__number=F("current_version"),
                versions__text__icontains=params["search"],
            )
        return records.order_by("-created_at")

    def perform_update(self, serializer):
        if serializer.instance.is_archived:
            raise ValidationError("Archived questions cannot be edited.")
        serializer.save()

    def perform_destroy(self, question):
        question.is_archived = True
        question.save(update_fields=["is_archived", "updated_at"])


class CategoryViewSet(ScopedViewSet):
    serializer_class = CategorySerializer
    permission_classes = [QuestionPermission]

    def get_queryset(self):
        return QuestionCategory.objects.filter(
            subject__in=scoped(Subject, self.request.user)
        ).order_by("name")


class ImportView(APIView):
    permission_classes = [QuestionPermission]
    parser_classes = [MultiPartParser]

    def post(self, request):
        upload = request.FILES.get("file")
        if not upload:
            raise ValidationError({"file": "Attach a CSV or XLSX file."})
        dry_run = request.data.get("dry_run", "true") != "false"
        result = import_questions(
            request, upload, request.data.get("subject"), dry_run
        )
        failed = result["errors"] and not dry_run
        return Response(result, status=400 if failed else 200)