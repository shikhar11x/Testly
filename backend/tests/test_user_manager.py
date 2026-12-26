from unittest.mock import patch

from django.test import SimpleTestCase

from apps.accounts.managers import UserManager


class UserManagerTests(SimpleTestCase):
    def test_create_superuser_sets_admin_active_status(self):
        manager = UserManager()
        with patch.object(manager, "create_user", return_value="user") as create_user:
            result = manager.create_superuser("admin@example.com", "password")

        self.assertEqual(result, "user")
        create_user.assert_called_once_with(
            "admin@example.com",
            "password",
            is_staff=True,
            is_superuser=True,
            role="ADMIN",
            status="ACTIVE",
        )
