from apps.academics.models import (
    AcademicSession,
    ClassGroup,
    Course,
    Enrollment,
    Subject,
)
from apps.institutions.models import DeanAssignment, Department, Institution

from .base import AuthTestCase

API = "/api/v1"


class AcademicTests(AuthTestCase):
    def setUp(self):
        super().setUp()
        self.cse = Department.objects.create(
            institution=self.institution, name="CSE", code="CSE"
        )
        self.law = Department.objects.create(
            institution=self.institution, name="Law", code="LAW"
        )
        session = AcademicSession.objects.create(
            institution=self.institution,
            name="2026-27",
            start_date="2026-07-01",
            end_date="2027-06-30",
        )
        self.course = Course.objects.create(
            department=self.cse, name="B.Tech", code="BT"
        )
        self.group = ClassGroup.objects.create(
            course=self.course, session=session, section="C", semester=7
        )
        self.current = Subject.objects.create(
            course=self.course, semester=7, name="DevOps", code="D7"
        )
        self.old = Subject.objects.create(
            course=self.course, semester=6, name="OS", code="O6"
        )

    def sign_in(self, role, **extra):
        user = self.make_user(f"{role.lower()}@x.com", role=role, **extra)
        self.client.force_authenticate(user)
        return user

    def ids(self, path):
        return [row["id"] for row in self.client.get(f"{API}/{path}").data["results"]]

    def test_dean_is_limited_to_own_department(self):
        dean = self.sign_in("DEAN")
        DeanAssignment.objects.create(user=dean, department=self.cse)
        self.assertEqual(self.ids("departments/"), [str(self.cse.pk)])
        response = self.client.post(
            f"{API}/courses/",
            {"department": self.law.pk, "name": "LLB", "code": "LLB"},
        )
        self.assertEqual(response.status_code, 400)

    def test_student_sees_only_current_semester(self):
        student = self.sign_in("STUDENT")
        Enrollment.objects.create(student=student, class_group=self.group)
        self.assertEqual(self.ids("subjects/"), [str(self.current.pk)])

    def test_teacher_cannot_write(self):
        self.sign_in("TEACHER")
        response = self.client.post(f"{API}/departments/", {"name": "X", "code": "X"})
        self.assertEqual(response.status_code, 403)

    def test_other_institution_gets_404(self):
        other = Institution.objects.create(name="Two", code="TWO")
        self.sign_in("ADMIN", institution=other)
        response = self.client.get(f"{API}/departments/{self.cse.pk}/")
        self.assertEqual(response.status_code, 404)

    def test_wrong_semester_assignment_is_rejected(self):
        teacher = self.make_user("t@x.com", role="TEACHER")
        self.sign_in("ADMIN")
        response = self.client.post(
            f"{API}/teaching-assignments/",
            {
                "teacher": teacher.pk,
                "class_group": self.group.pk,
                "subject": self.old.pk,
            },
        )
        self.assertEqual(response.status_code, 400)

    def test_duplicate_department_code_is_rejected(self):
        self.sign_in("ADMIN")
        response = self.client.post(f"{API}/departments/", {"name": "C", "code": "CSE"})
        self.assertEqual(response.status_code, 400)