from django.db import models

from apps.common.models import BaseModel


class Institution(BaseModel):
    name = models.CharField(max_length=150)
    code = models.CharField(max_length=20, unique=True)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return self.name


class Department(BaseModel):
    institution = models.ForeignKey(
        Institution, on_delete=models.PROTECT, related_name="departments"
    )
    name = models.CharField(max_length=150)
    code = models.CharField(max_length=20)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["institution", "code"], name="unique_department_code"
            )
        ]


class DeanAssignment(BaseModel):
    user = models.ForeignKey(
        "accounts.User", on_delete=models.PROTECT, related_name="dean_assignments"
    )
    department = models.ForeignKey(
        Department, on_delete=models.PROTECT, related_name="dean_assignments"
    )

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["user", "department"], name="unique_dean_department"
            )
        ]