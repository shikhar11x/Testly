from django.core.files.uploadedfile import SimpleUploadedFile

from apps.questions.models import Question

from .question_base import API, QuestionTestCase

HEADER = "type,text,marks,option_a,option_b,correct\n"
GOOD = "MCQ,Pick one,1,yes,no,A\n"


class ImportTests(QuestionTestCase):
    def upload(self, body, dry_run):
        data = {
            "file": SimpleUploadedFile("q.csv", (HEADER + body).encode()),
            "subject": str(self.subject.pk),
            "dry_run": dry_run,
        }
        return self.client.post(f"{API}import/", data, format="multipart")

    def test_dry_run_saves_nothing(self):
        self.assertEqual(self.upload(GOOD, "true").data["valid"], 1)
        self.assertEqual(Question.objects.count(), 0)

    def test_import_saves_questions(self):
        self.assertEqual(self.upload(GOOD, "false").data["created"], 1)

    def test_one_bad_row_saves_nothing(self):
        response = self.upload(GOOD + "MCQ,Bad,1,only,,A\n", "false")
        self.assertEqual(response.status_code, 400)
        self.assertEqual(Question.objects.count(), 0)