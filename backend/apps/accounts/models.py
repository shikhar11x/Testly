from django.contrib.auth.models import AbstractUser
from django.db import models

from apps.common.models import BaseModel

from .managers import UserManager


class User(AbstractUser, BaseModel):
    class Role(models.TextChoices):
        STUDENT = "STUDENT"
        TEACHER = "TEACHER"
        DEAN = "DEAN"
        ADMIN = "ADMIN"

    class Status(models.TextChoices):
        PENDING = "PENDING"
        ACTIVE = "ACTIVE"

    username = None
    email = models.EmailField(unique=True)
    role = models.CharField(max_length=10, choices=Role.choices, default=Role.STUDENT)
    status = models.CharField(
        max_length=10, choices=Status.choices, default=Status.PENDING
    )
    institution = models.ForeignKey(
        "institutions.Institution",
        null=True,
        blank=True,
        on_delete=models.PROTECT,
        related_name="users",
    )
    phone = models.CharField(max_length=15, blank=True)

    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = []

    objects = UserManager()

    def __str__(self):
        return self.email