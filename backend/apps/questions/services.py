from django.db import transaction

from .models import CodingTestCase, Question, QuestionOption, QuestionVersion

META = ("topic", "category", "difficulty")


def add_version(question, data):
    version = QuestionVersion.objects.create(
        question=question,
        number=question.current_version,
        text=data["text"],
        marks=data["marks"],
        negative_marks=data["negative_marks"],
        answer_key=data["answer_key"],
        explanation=data["explanation"],
    )
    QuestionOption.objects.bulk_create(
        QuestionOption(version=version, position=i, **option)
        for i, option in enumerate(data["options"])
    )
    CodingTestCase.objects.bulk_create(
        CodingTestCase(version=version, position=i, **case)
        for i, case in enumerate(data["test_cases"])
    )


@transaction.atomic
def create_question(data, user):
    question = Question.objects.create(
        subject=data["subject"],
        type=data["type"],
        created_by=user,
        **{name: data[name] for name in META},
    )
    add_version(question, data)
    return question


@transaction.atomic
def update_question(question, data):
    locked = Question.objects.select_for_update().get(pk=question.pk)
    for name in META:
        setattr(locked, name, data[name])
    locked.current_version += 1
    locked.save()
    add_version(locked, data)
    return locked