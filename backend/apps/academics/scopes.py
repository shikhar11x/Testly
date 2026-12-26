from django.db.models import Exists, OuterRef

from apps.institutions.models import DeanAssignment, Department

from .models import (
    AcademicSession,
    ClassGroup,
    Course,
    Enrollment,
    Subject,
    TeachingAssignment,
    Topic,
)

EVERYTHING = "*"


def student_subjects(user):
    return Exists(
        ClassGroup.objects.filter(
            course=OuterRef("course"),
            semester=OuterRef("semester"),
            enrollments__student=user,
        )
    )


def student_topics(user):
    return Exists(
        Subject.objects.filter(student_subjects(user), pk=OuterRef("subject"))
    )


SUBJECT_DEPT = "course__department__"
CLASS_DEPT = "class_group__course__department__"

SCOPES = {
    Department: {
        "institution": "institution",
        "DEAN": "dean_assignments__user",
        "TEACHER": "courses__classes__teaching_assignments__teacher",
        "STUDENT": "courses__classes__enrollments__student",
    },
    AcademicSession: {
        "institution": "institution",
        "DEAN": EVERYTHING,
        "TEACHER": EVERYTHING,
        "STUDENT": EVERYTHING,
    },
    Course: {
        "institution": "department__institution",
        "DEAN": "department__dean_assignments__user",
        "TEACHER": "classes__teaching_assignments__teacher",
        "STUDENT": "classes__enrollments__student",
    },
    ClassGroup: {
        "institution": SUBJECT_DEPT + "institution",
        "DEAN": SUBJECT_DEPT + "dean_assignments__user",
        "TEACHER": "teaching_assignments__teacher",
        "STUDENT": "enrollments__student",
    },
    Subject: {
        "institution": SUBJECT_DEPT + "institution",
        "DEAN": SUBJECT_DEPT + "dean_assignments__user",
        "TEACHER": "teaching_assignments__teacher",
        "STUDENT": student_subjects,
    },
    Topic: {
        "institution": "subject__" + SUBJECT_DEPT + "institution",
        "DEAN": "subject__" + SUBJECT_DEPT + "dean_assignments__user",
        "TEACHER": "subject__teaching_assignments__teacher",
        "STUDENT": student_topics,
    },
    Enrollment: {
        "institution": CLASS_DEPT + "institution",
        "DEAN": CLASS_DEPT + "dean_assignments__user",
        "TEACHER": "class_group__teaching_assignments__teacher",
        "STUDENT": "student",
    },
    TeachingAssignment: {
        "institution": CLASS_DEPT + "institution",
        "DEAN": CLASS_DEPT + "dean_assignments__user",
        "TEACHER": "teacher",
        "STUDENT": "class_group__enrollments__student",
    },
    DeanAssignment: {
        "institution": "department__institution",
        "DEAN": "user",
    },
}


def scoped(model, user):
    rules = SCOPES[model]
    records = model.objects.filter(**{rules["institution"]: user.institution_id})
    if user.role == "ADMIN":
        return records
    rule = rules.get(user.role)
    if rule is None:
        return model.objects.none()
    if rule == EVERYTHING:
        return records
    if callable(rule):
        return records.filter(rule(user))
    return records.filter(**{rule: user}).distinct()