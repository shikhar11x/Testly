from rest_framework.permissions import BasePermission


class IsInstitutionAdmin(BasePermission):
    def has_permission(self, request, view):
        user = request.user
        return bool(
            user
            and user.is_authenticated
            and user.role == "ADMIN"
            and user.institution_id
        )


class IsWebClient(BasePermission):
    """A custom header forces a CORS preflight, which blocks CSRF."""

    def has_permission(self, request, view):
        return request.headers.get("X-Testly-Client") == "web"