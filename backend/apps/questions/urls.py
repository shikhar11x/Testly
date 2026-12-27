from django.urls import path
from rest_framework.routers import DefaultRouter

from . import views

router = DefaultRouter()
router.register("questions", views.QuestionViewSet, basename="questions")
router.register(
    "question-categories", views.CategoryViewSet, basename="question-categories"
)

urlpatterns = [
    path("questions/import/", views.ImportView.as_view(), name="question-import"),
    *router.urls,
]