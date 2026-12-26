from django.contrib.auth.password_validation import validate_password
from rest_framework import serializers
from rest_framework.exceptions import AuthenticationFailed
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

from apps.institutions.models import Institution

from ..models import User
from .users import UserSerializer


class LoginSerializer(TokenObtainPairSerializer):
    def validate(self, attrs):
        attrs[self.username_field] = attrs[self.username_field].lower()
        data = super().validate(attrs)
        if self.user.status != User.Status.ACTIVE:
            raise AuthenticationFailed("Your account is awaiting approval.")
        data["user"] = UserSerializer(self.user).data
        return data


class RegisterSerializer(serializers.Serializer):
    institution_code = serializers.CharField(max_length=20)
    email = serializers.EmailField()
    password = serializers.CharField(validators=[validate_password])
    first_name = serializers.CharField(max_length=150)
    last_name = serializers.CharField(max_length=150, allow_blank=True)

    def validate_institution_code(self, value):
        institution = Institution.objects.filter(
            code=value.upper(), is_active=True
        ).first()
        if not institution:
            raise serializers.ValidationError("Invalid institution code.")
        return institution

    def validate_email(self, value):
        value = value.lower()
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError("This email is already registered.")
        return value

    def create(self, validated_data):
        institution = validated_data.pop("institution_code")
        return User.objects.create_user(institution=institution, **validated_data)