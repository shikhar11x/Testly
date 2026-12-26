import re

from django.core import mail

from .base import AuthTestCase


class PasswordResetTests(AuthTestCase):
    def test_reset_changes_password(self):
        self.make_user("a@x.com")
        self.client.post("/api/v1/auth/password/forgot/", {"email": "a@x.com"})
        uid, token = re.search(r"uid=(.+?)&token=(\S+)", mail.outbox[0].body).groups()
        response = self.client.post(
            "/api/v1/auth/password/reset/",
            {"uid": uid, "token": token, "password": "An0ther-pass-456"},
        )
        self.assertEqual(response.status_code, 200)
        self.assertEqual(self.login("a@x.com", "An0ther-pass-456").status_code, 200)

    def test_unknown_email_gets_same_answer(self):
        response = self.client.post(
            "/api/v1/auth/password/forgot/", {"email": "none@x.com"}
        )
        self.assertEqual(response.status_code, 200)
        self.assertEqual(len(mail.outbox), 0)