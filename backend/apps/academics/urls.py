from django.urls import path
from rest_framework.routers import DefaultRouter

from . import views
from .my import MyAcademicsView

router = DefaultRouter()
for prefix, viewset in [
    ("departments", views.DepartmentViewSet),
    ("dean-assignments", views.DeanAssignmentViewSet),
    ("sessions", views.SessionViewSet),
    ("courses", views.CourseViewSet),
    ("classes", views.ClassViewSet),
    ("subjects", views.SubjectViewSet),
    ("topics", views.TopicViewSet),
    ("enrollments", views.EnrollmentViewSet),
    ("teaching-assignments", views.TeachingViewSet),
    ("people", views.PeopleViewSet),
]:
    router.register(prefix, viewset, basename=prefix)

urlpatterns = [
    path("my-academics/", MyAcademicsView.as_view(), name="my-academics"),
    *router.urls,
]