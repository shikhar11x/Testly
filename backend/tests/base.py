from django.core.cache import cache
from rest_framework.test import APITestCase

from apps.accounts.models import User
from apps.institutions.models import Institution

PASSWORD = "Str0ng-pass-123"


class AuthTestCase(APITestCase):
    def setUp(self):
        cache.clear()
        self.institution = Institution.objects.create(name="One", code="ONE")

    def make_user(self, email, role="STUDENT", institution=None, state="ACTIVE"):
        return User.objects.create_user(
            email,
            PASSWORD,
            role=role,
            status=state,
            institution=institution or self.institution,
        )

    def login(self, email, password=PASSWORD):
        return self.client.post(
            "/api/v1/auth/login/", {"email": email, "password": password}
        )