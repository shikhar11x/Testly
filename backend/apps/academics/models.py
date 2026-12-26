from django.db import models

from apps.common.models import BaseModel


def link(to, name):
    return models.ForeignKey(to, on_delete=models.PROTECT, related_name=name)


def unique(*fields, name):
    return models.UniqueConstraint(fields=fields, name=name)


class AcademicSession(BaseModel):
    institution = link("institutions.Institution", "sessions")
    name = models.CharField(max_length=50)
    start_date = models.DateField()
    end_date = models.DateField()

    class Meta:
        constraints = [unique("institution", "name", name="unique_session")]


class Course(BaseModel):
    department = link("institutions.Department", "courses")
    name = models.CharField(max_length=150)
    code = models.CharField(max_length=20)

    class Meta:
        constraints = [unique("department", "code", name="unique_course")]


class ClassGroup(BaseModel):
    course = link(Course, "classes")
    session = link(AcademicSession, "classes")
    section = models.CharField(max_length=10)
    semester = models.PositiveSmallIntegerField()

    class Meta:
        constraints = [
            unique("course", "session", "section", "semester", name="unique_class")
        ]


class Subject(BaseModel):
    course = link(Course, "subjects")
    semester = models.PositiveSmallIntegerField()
    name = models.CharField(max_length=150)
    code = models.CharField(max_length=20)

    class Meta:
        constraints = [unique("course", "code", name="unique_subject")]


class Topic(BaseModel):
    subject = link(Subject, "topics")
    name = models.CharField(max_length=150)

    class Meta:
        constraints = [unique("subject", "name", name="unique_topic")]


class Enrollment(BaseModel):
    student = link("accounts.User", "enrollments")
    class_group = link(ClassGroup, "enrollments")

    class Meta:
        constraints = [unique("student", "class_group", name="unique_enrollment")]


class TeachingAssignment(BaseModel):
    teacher = link("accounts.User", "teaching_assignments")
    class_group = link(ClassGroup, "teaching_assignments")
    subject = link(Subject, "teaching_assignments")

    class Meta:
        constraints = [
            unique("teacher", "class_group", "subject", name="unique_teaching")
        ]