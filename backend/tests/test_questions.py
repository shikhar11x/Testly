from apps.questions.models import Question

from .question_base import API, QuestionTestCase


class QuestionTests(QuestionTestCase):
    def test_teacher_creates_mcq(self):
        response = self.create()
        self.assertEqual(response.status_code, 201)
        self.assertEqual(response.data["version"], 1)

    def test_mcq_needs_one_correct_option(self):
        options = [{"text": "a", "is_correct": True}] * 2
        self.assertEqual(self.create(options=options).status_code, 400)

    def test_edit_keeps_old_version(self):
        pk = self.create().data["id"]
        response = self.client.put(f"{API}{pk}/", self.mcq(text="New"), format="json")
        self.assertEqual(response.data["version"], 2)
        self.assertEqual(Question.objects.get(pk=pk).versions.count(), 2)

    def test_delete_only_archives(self):
        pk = self.create().data["id"]
        self.client.delete(f"{API}{pk}/")
        self.assertTrue(Question.objects.get(pk=pk).is_archived)
        self.assertEqual(self.client.get(API).data["count"], 0)

    def test_student_has_no_access(self):
        self.client.force_authenticate(self.make_user("s@x.com"))
        self.assertEqual(self.client.get(API).status_code, 403)

    def test_unassigned_subject_is_rejected(self):
        response = self.create(subject=str(self.other.pk))
        self.assertEqual(response.status_code, 400)

    def test_coding_needs_a_sample_case(self):
        response = self.create(
            type="CODING",
            options=[],
            answer_key={"language": "python"},
            test_cases=[{"expected_output": "1", "is_hidden": True}],
        )
        self.assertEqual(response.status_code, 400)