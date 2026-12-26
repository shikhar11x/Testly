from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView

from .views import auth, password, users, web_auth

urlpatterns = [
    path("auth/register/", auth.RegisterView.as_view(), name="register"),
    path("auth/login/", auth.LoginView.as_view(), name="login"),
    path("auth/refresh/", TokenRefreshView.as_view(), name="refresh"),
    path("auth/logout/", auth.LogoutView.as_view(), name="logout"),
    path("auth/web/login/", web_auth.WebLoginView.as_view(), name="web-login"),
    path("auth/web/refresh/", web_auth.WebRefreshView.as_view(), name="web-refresh"),
    path("auth/web/logout/", web_auth.WebLogoutView.as_view(), name="web-logout"),
    path("auth/password/forgot/", password.ForgotPasswordView.as_view(), name="forgot"),
    path("auth/password/reset/", password.ResetPasswordView.as_view(), name="reset"),
    path("me/", users.MeView.as_view(), name="me"),
    path("users/", users.UserListCreateView.as_view(), name="users"),
    path("users/<uuid:pk>/approve/", users.ApproveUserView.as_view(), name="approve"),
]