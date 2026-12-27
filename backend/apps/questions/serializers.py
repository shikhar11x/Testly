from decimal import Decimal

from rest_framework import serializers

from apps.academics.models import Subject, Topic
from apps.academics.scopes import scoped

from .models import Question, QuestionCategory
from .services import create_question, update_question
from .validators import clean_content


class OptionSerializer(serializers.Serializer):
    text = serializers.CharField(max_length=1000)
    is_correct = serializers.BooleanField(default=False)


class TestCaseSerializer(serializers.Serializer):
    input_data = serializers.CharField(
        allow_blank=True, default="", trim_whitespace=False
    )
    expected_output = serializers.CharField(trim_whitespace=False)
    is_hidden = serializers.BooleanField(default=True)
    weight = serializers.IntegerField(min_value=1, max_value=100, default=1)


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = QuestionCategory
        fields = ["id", "subject", "name"]

    def get_fields(self):
        fields = super().get_fields()
        fields["subject"].queryset = scoped(Subject, self.context["request"].user)
        return fields


class QuestionSerializer(serializers.Serializer):
    subject = serializers.PrimaryKeyRelatedField(queryset=Subject.objects.none())
    topic = serializers.PrimaryKeyRelatedField(
        queryset=Topic.objects.none(), allow_null=True, default=None
    )
    category = serializers.PrimaryKeyRelatedField(
        queryset=QuestionCategory.objects.none(), allow_null=True, default=None
    )
    type = serializers.ChoiceField(choices=Question.Type.choices)
    difficulty = serializers.ChoiceField(
        choices=Question.Difficulty.choices, default="MEDIUM"
    )
    text = serializers.CharField(max_length=10000)
    marks = serializers.DecimalField(
        max_digits=6, decimal_places=2, min_value=Decimal("0.25")
    )
    negative_marks = serializers.DecimalField(
        max_digits=6, decimal_places=2, min_value=Decimal("0"), default=Decimal("0")
    )
    explanation = serializers.CharField(allow_blank=True, default="")
    answer_key = serializers.DictField(default=dict)
    options = OptionSerializer(many=True, default=list)
    test_cases = TestCaseSerializer(many=True, default=list)

    def get_fields(self):
        fields = super().get_fields()
        subjects = scoped(Subject, self.context["request"].user)
        fields["subject"].queryset = subjects
        fields["topic"].queryset = Topic.objects.filter(subject__in=subjects)
        fields["category"].queryset = QuestionCategory.objects.filter(
            subject__in=subjects
        )
        return fields

    def validate(self, attrs):
        current = self.instance
        if current and (
            attrs["type"] != current.type or attrs["subject"] != current.subject
        ):
            raise serializers.ValidationError("Type and subject cannot change.")
        for name in ("topic", "category"):
            if attrs[name] and attrs[name].subject_id != attrs["subject"].pk:
                raise serializers.ValidationError(
                    {name: "Belongs to another subject."}
                )
        if attrs["negative_marks"] > attrs["marks"]:
            raise serializers.ValidationError(
                {"negative_marks": "Cannot exceed marks."}
            )
        attrs["answer_key"] = clean_content(attrs["type"], attrs)
        return attrs

    def create(self, data):
        return create_question(data, self.context["request"].user)

    def update(self, instance, data):
        return update_question(instance, data)

    def to_representation(self, question):
        question = (
            Question.objects.prefetch_related("versions__options", "versions__test_cases")
            .get(pk=question.pk)
            if not getattr(question, "_prefetched_objects_cache", None)
            else question
        )
        version = question.latest
        return {
            "id": str(question.pk),
            "subject": str(question.subject_id),
            "topic": str(question.topic_id) if question.topic_id else None,
            "category": str(question.category_id) if question.category_id else None,
            "type": question.type,
            "difficulty": question.difficulty,
            "version": version.number,
            "is_archived": question.is_archived,
            "text": version.text,
            "marks": str(version.marks),
            "negative_marks": str(version.negative_marks),
            "explanation": version.explanation,
            "answer_key": version.answer_key,
            "options": OptionSerializer(version.options.all(), many=True).data,
            "test_cases": TestCaseSerializer(version.test_cases.all(), many=True).data,
            "created_at": question.created_at.isoformat(),
        }