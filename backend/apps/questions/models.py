from django.db import models

from apps.common.models import BaseModel


def required(to, name):
    return models.ForeignKey(to, on_delete=models.PROTECT, related_name=name)


def optional(to, name):
    return models.ForeignKey(
        to, on_delete=models.PROTECT, related_name=name, null=True, blank=True
    )


def child(to, name):
    return models.ForeignKey(to, on_delete=models.CASCADE, related_name=name)


class QuestionCategory(BaseModel):
    subject = required("academics.Subject", "question_categories")
    name = models.CharField(max_length=100)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["subject", "name"], name="unique_category"
            )
        ]


class Question(BaseModel):
    class Type(models.TextChoices):
        MCQ = "MCQ"
        MSQ = "MSQ"
        TRUE_FALSE = "TRUE_FALSE"
        FILL_BLANK = "FILL_BLANK"
        SHORT = "SHORT"
        LONG = "LONG"
        CODING = "CODING"

    class Difficulty(models.TextChoices):
        EASY = "EASY"
        MEDIUM = "MEDIUM"
        HARD = "HARD"

    subject = required("academics.Subject", "questions")
    topic = optional("academics.Topic", "questions")
    category = optional(QuestionCategory, "questions")
    type = models.CharField(max_length=12, choices=Type.choices)
    difficulty = models.CharField(max_length=6, choices=Difficulty.choices)
    created_by = required("accounts.User", "questions")
    current_version = models.PositiveIntegerField(default=1)
    is_archived = models.BooleanField(default=False)

    @property
    def latest(self):
        return next(
            v for v in self.versions.all() if v.number == self.current_version
        )


class QuestionVersion(BaseModel):
    question = child(Question, "versions")
    number = models.PositiveIntegerField()
    text = models.TextField()
    marks = models.DecimalField(max_digits=6, decimal_places=2)
    negative_marks = models.DecimalField(max_digits=6, decimal_places=2, default=0)
    answer_key = models.JSONField(default=dict, blank=True)
    explanation = models.TextField(blank=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["question", "number"], name="unique_question_version"
            )
        ]


class QuestionOption(BaseModel):
    version = child(QuestionVersion, "options")
    text = models.CharField(max_length=1000)
    is_correct = models.BooleanField(default=False)
    position = models.PositiveSmallIntegerField()

    class Meta:
        ordering = ["position"]


class CodingTestCase(BaseModel):
    version = child(QuestionVersion, "test_cases")
    input_data = models.TextField(blank=True)
    expected_output = models.TextField()
    is_hidden = models.BooleanField(default=True)
    weight = models.PositiveSmallIntegerField(default=1)
    position = models.PositiveSmallIntegerField()

    class Meta:
        ordering = ["position"]