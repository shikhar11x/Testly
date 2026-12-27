from rest_framework.exceptions import PermissionDenied
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import ClassGroup, Subject
from .scopes import scoped


def subjects_for(user, group):
    if user.role == "TEACHER":
        return Subject.objects.filter(
            teaching_assignments__class_group=group,
            teaching_assignments__teacher=user,
        ).distinct()
    return Subject.objects.filter(course=group.course, semester=group.semester)


class MyAcademicsView(APIView):
    def get(self, request):
        user = request.user
        if user.role not in ("STUDENT", "TEACHER"):
            raise PermissionDenied("Only students and teachers have classes.")
        groups = (
            scoped(ClassGroup, user)
            .select_related("course", "session")
            .order_by("semester", "section")
        )
        return Response(
            [
                {
                    "id": str(group.pk),
                    "course": group.course.name,
                    "session": group.session.name,
                    "semester": group.semester,
                    "section": group.section,
                    "subjects": [
                        {"id": str(s.pk), "name": s.name, "code": s.code}
                        for s in subjects_for(user, group).order_by("name")
                    ],
                }
                for group in groups
            ]
        )