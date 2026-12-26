from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle
from rest_framework.views import APIView

from ..models import User
from ..serializers.password import ForgotPasswordSerializer, ResetPasswordSerializer
from ..services import revoke_all_sessions, send_password_reset


class PublicSensitiveView(APIView):
    authentication_classes = []
    permission_classes = [AllowAny]
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "sensitive"


class ForgotPasswordView(PublicSensitiveView):
    def post(self, request):
        serializer = ForgotPasswordSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = User.objects.filter(
            email=serializer.validated_data["email"].lower(), is_active=True
        ).first()
        if user:
            send_password_reset(user)
        return Response({"detail": "If the account exists, a reset link was sent."})


class ResetPasswordView(PublicSensitiveView):
    def post(self, request):
        serializer = ResetPasswordSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.validated_data["user"]
        user.set_password(serializer.validated_data["password"])
        user.save(update_fields=["password", "updated_at"])
        revoke_all_sessions(user)
        return Response({"detail": "Password updated."})