from .base import PASSWORD, AuthTestCase


class AuthFlowTests(AuthTestCase):
    def test_registered_student_is_pending(self):
        response = self.client.post(
            "/api/v1/auth/register/",
            {
                "institution_code": "one",
                "email": "New@x.com",
                "password": PASSWORD,
                "first_name": "New",
                "last_name": "",
            },
        )
        self.assertEqual(response.status_code, 201)
        self.assertEqual(self.login("new@x.com").status_code, 401)

    def test_logout_blocks_refresh(self):
        self.make_user("a@x.com")
        refresh = self.login("a@x.com").data["refresh"]
        self.client.post("/api/v1/auth/logout/", {"refresh": refresh})
        response = self.client.post("/api/v1/auth/refresh/", {"refresh": refresh})
        self.assertEqual(response.status_code, 401)

    def test_web_session_uses_cookie(self):
        self.make_user("a@x.com")
        web = {"HTTP_X_TESTLY_CLIENT": "web"}
        response = self.client.post(
            "/api/v1/auth/web/login/",
            {"email": "a@x.com", "password": PASSWORD},
            **web,
        )
        self.assertNotIn("refresh", response.data)
        self.assertTrue(response.cookies["testly_refresh"]["httponly"])
        self.assertEqual(
            self.client.post("/api/v1/auth/web/refresh/").status_code, 403
        )
        self.assertEqual(
            self.client.post("/api/v1/auth/web/refresh/", **web).status_code, 200
        )