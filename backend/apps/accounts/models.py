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

    username = None
    email = models.EmailField(unique=True)
    role = models.CharField(max_length=10, choices=Role.choices, default=Role.STUDENT)

    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = []

    objects = UserManager()

    def __str__(self):
        return self.email