from django.conf import settings
from rest_framework import status
from rest_framework.exceptions import NotAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.exceptions import InvalidToken, TokenError
from rest_framework_simplejwt.views import TokenRefreshView

from apps.common.permissions import IsWebClient

from .auth import LoginView, blacklist

COOKIE = "testly_refresh"
COOKIE_PATH = "/api/v1/auth/web/"


def set_refresh_cookie(response, token):
    response.set_cookie(
        COOKIE,
        token,
        max_age=int(settings.SIMPLE_JWT["REFRESH_TOKEN_LIFETIME"].total_seconds()),
        path=COOKIE_PATH,
        httponly=True,
        secure=settings.REFRESH_COOKIE_SECURE,
        samesite="Strict",
    )


class WebLoginView(LoginView):
    permission_classes = [IsWebClient]

    def post(self, request, *args, **kwargs):
        response = super().post(request, *args, **kwargs)
        set_refresh_cookie(response, response.data.pop("refresh"))
        return response


class WebRefreshView(TokenRefreshView):
    permission_classes = [IsWebClient]

    def post(self, request, *args, **kwargs):
        token = request.COOKIES.get(COOKIE)
        if not token:
            raise NotAuthenticated("No active session.")
        serializer = self.get_serializer(data={"refresh": token})
        try:
            serializer.is_valid(raise_exception=True)
        except TokenError as error:
            raise InvalidToken(error.args[0])
        data = dict(serializer.validated_data)
        response = Response(data)
        set_refresh_cookie(response, data.pop("refresh"))
        response.data = data
        return response


class WebLogoutView(APIView):
    authentication_classes = []
    permission_classes = [IsWebClient]

    def post(self, request):
        blacklist(request.COOKIES.get(COOKIE))
        response = Response(status=status.HTTP_204_NO_CONTENT)
        response.delete_cookie(COOKIE, path=COOKIE_PATH, samesite="Strict")
        return response