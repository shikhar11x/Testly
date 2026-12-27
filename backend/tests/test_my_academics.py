from apps.academics.models import (
    AcademicSession,
    ClassGroup,
    Course,
    Enrollment,
    Subject,
    TeachingAssignment,
)
from apps.institutions.models import Department

from .base import AuthTestCase


class MyAcademicsTests(AuthTestCase):
    def setUp(self):
        super().setUp()
        department = Department.objects.create(
            institution=self.institution, name="CSE", code="CSE"
        )
        session = AcademicSession.objects.create(
            institution=self.institution,
            name="2026-27",
            start_date="2026-07-01",
            end_date="2027-06-30",
        )
        course = Course.objects.create(department=department, name="BT", code="BT")
        self.group = ClassGroup.objects.create(
            course=course, session=session, section="C", semester=7
        )
        self.first = Subject.objects.create(
            course=course, semester=7, name="AI", code="A"
        )
        Subject.objects.create(course=course, semester=7, name="DevOps", code="D")

    def subjects(self, user):
        self.client.force_authenticate(user)
        data = self.client.get("/api/v1/my-academics/").data
        return [s["name"] for row in data for s in row["subjects"]]

    def test_student_sees_all_subjects_of_class(self):
        student = self.make_user("s@x.com")
        Enrollment.objects.create(student=student, class_group=self.group)
        self.assertEqual(self.subjects(student), ["AI", "DevOps"])

    def test_teacher_sees_only_assigned_subjects(self):
        teacher = self.make_user("t@x.com", role="TEACHER")
        TeachingAssignment.objects.create(
            teacher=teacher, class_group=self.group, subject=self.first
        )
        self.assertEqual(self.subjects(teacher), ["AI"])

    def test_admin_is_rejected(self):
        self.client.force_authenticate(self.make_user("a@x.com", role="ADMIN"))
        self.assertEqual(self.client.get("/api/v1/my-academics/").status_code, 403)