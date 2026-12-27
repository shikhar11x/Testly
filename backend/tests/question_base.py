from apps.academics.models import (
    AcademicSession,
    ClassGroup,
    Course,
    Subject,
    TeachingAssignment,
)
from apps.institutions.models import Department

from .base import AuthTestCase

API = "/api/v1/questions/"


class QuestionTestCase(AuthTestCase):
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
        group = ClassGroup.objects.create(
            course=course, session=session, section="C", semester=7
        )
        self.subject = Subject.objects.create(
            course=course, semester=7, name="AI", code="A"
        )
        self.other = Subject.objects.create(
            course=course, semester=7, name="ML", code="M"
        )
        self.teacher = self.make_user("t@x.com", role="TEACHER")
        TeachingAssignment.objects.create(
            teacher=self.teacher, class_group=group, subject=self.subject
        )
        self.client.force_authenticate(self.teacher)

    def mcq(self, **changes):
        return {
            "subject": str(self.subject.pk),
            "type": "MCQ",
            "text": "2 + 2 = ?",
            "marks": "1",
            "options": [
                {"text": "4", "is_correct": True},
                {"text": "5", "is_correct": False},
            ],
            **changes,
        }

    def create(self, **changes):
        return self.client.post(API, self.mcq(**changes), format="json")