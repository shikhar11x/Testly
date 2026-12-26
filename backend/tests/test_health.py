from unittest.mock import patch

from django.db import DatabaseError
from django.urls import reverse
from rest_framework.test import APITestCase


class HealthTests(APITestCase):
    def test_health_is_ok(self):
        response = self.client.get(reverse("health"))
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), {"status": "ok", "database": "ok"})

    def test_health_reports_database_failure(self):
        with patch("apps.common.views.connection.cursor", side_effect=DatabaseError):
            response = self.client.get(reverse("health"))
        self.assertEqual(response.status_code, 503)