from apps.institutions.models import Institution

from .base import AuthTestCase


class PermissionTests(AuthTestCase):
    def test_student_cannot_list_users(self):
        self.client.force_authenticate(self.make_user("s@x.com"))
        self.assertEqual(self.client.get("/api/v1/users/").status_code, 403)

    def test_admin_can_approve_own_student(self):
        student = self.make_user("s@x.com", state="PENDING")
        self.client.force_authenticate(self.make_user("a@x.com", role="ADMIN"))
        response = self.client.post(f"/api/v1/users/{student.pk}/approve/")
        self.assertEqual(response.data["status"], "ACTIVE")

    def test_admin_cannot_touch_other_institution(self):
        other = Institution.objects.create(name="Two", code="TWO")
        student = self.make_user("s@y.com", institution=other, state="PENDING")
        self.client.force_authenticate(self.make_user("a@x.com", role="ADMIN"))
        response = self.client.post(f"/api/v1/users/{student.pk}/approve/")
        self.assertEqual(response.status_code, 404)

    def test_user_cannot_change_own_role(self):
        self.client.force_authenticate(self.make_user("s@x.com"))
        response = self.client.patch("/api/v1/me/", {"role": "ADMIN"})
        self.assertEqual(response.data["role"], "STUDENT")