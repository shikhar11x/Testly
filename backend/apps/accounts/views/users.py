from django.shortcuts import get_object_or_404
from rest_framework import generics
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.common.permissions import IsInstitutionAdmin

from ..models import User
from ..serializers.users import AdminUserCreateSerializer, UserSerializer


class MeView(generics.RetrieveUpdateAPIView):
    serializer_class = UserSerializer
    http_method_names = ["get", "patch", "options"]

    def get_object(self):
        return self.request.user


class UserListCreateView(generics.ListCreateAPIView):
    permission_classes = [IsInstitutionAdmin]

    def get_queryset(self):
        users = User.objects.filter(institution=self.request.user.institution)
        status = self.request.query_params.get("status")
        if status:
            users = users.filter(status=status.upper())
        return users.select_related("institution").order_by("-created_at")

    def get_serializer_class(self):
        if self.request.method == "POST":
            return AdminUserCreateSerializer
        return UserSerializer


class ApproveUserView(APIView):
    permission_classes = [IsInstitutionAdmin]

    def post(self, request, pk):
        user = get_object_or_404(User, pk=pk, institution=request.user.institution)
        user.status = User.Status.ACTIVE
        user.save(update_fields=["status", "updated_at"])
        return Response(UserSerializer(user).data)