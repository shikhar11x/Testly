from getpass import getpass

from django.conf import settings
from django.contrib.auth.password_validation import validate_password
from django.core.management.base import BaseCommand, CommandError

from apps.accounts.models import User
from apps.institutions.models import Institution


class Command(BaseCommand):
    help = "Create demo accounts for local development"

    def handle(self, *args, **options):
        if not settings.DEBUG:
            raise CommandError("Demo accounts are for development only.")
        institution = Institution.objects.filter(code="KRMU").first()
        if not institution:
            raise CommandError("Run setup_institution for KRMU first.")
        password = getpass("Demo password: ")
        validate_password(password)
        for role in User.Role.values:
            email = f"demo.{role.lower()}@testly.local"
            user, _ = User.objects.get_or_create(
                email=email, defaults={"institution": institution}
            )
            user.first_name = f"Demo {role.title()}"
            user.role = role
            user.status = User.Status.ACTIVE
            user.set_password(password)
            user.save()
        self.stdout.write(self.style.SUCCESS("Demo accounts ready"))