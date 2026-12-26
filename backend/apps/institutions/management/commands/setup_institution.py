from getpass import getpass

from django.contrib.auth.password_validation import validate_password
from django.core.management.base import BaseCommand
from django.db import transaction

from apps.accounts.models import User
from apps.institutions.models import Institution


class Command(BaseCommand):
    help = "Create an institution and its first admin"

    def add_arguments(self, parser):
        parser.add_argument("--name", required=True)
        parser.add_argument("--code", required=True)
        parser.add_argument("--email", required=True)

    @transaction.atomic
    def handle(self, *args, **options):
        password = getpass("Admin password: ")
        validate_password(password)
        institution = Institution.objects.create(
            name=options["name"], code=options["code"].upper()
        )
        User.objects.create_user(
            options["email"],
            password,
            institution=institution,
            role=User.Role.ADMIN,
            status=User.Status.ACTIVE,
        )
        self.stdout.write(self.style.SUCCESS("Institution and admin created"))