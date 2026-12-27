import csv
import io
import zipfile

from django.db import transaction
from openpyxl import load_workbook
from rest_framework.exceptions import ValidationError

from .models import QuestionCategory
from .serializers import QuestionSerializer

MAX_BYTES = 2 * 1024 * 1024
MAX_ROWS = 500


def clean(row):
    return {
        str(k).strip().lower(): "" if v is None else str(v).strip()
        for k, v in row.items()
        if k
    }


def read_rows(upload):
    if upload.size > MAX_BYTES:
        raise ValidationError({"file": "File is larger than 2 MB."})
    name = upload.name.lower()
    try:
        if name.endswith(".csv"):
            text = upload.read().decode("utf-8-sig")
            rows = list(csv.DictReader(io.StringIO(text)))
        elif name.endswith(".xlsx"):
            sheet = load_workbook(upload, read_only=True, data_only=True).active
            values = sheet.iter_rows(values_only=True)
            header = next(values, ())
            rows = [dict(zip(header, row)) for row in values if any(row)]
        else:
            raise ValidationError({"file": "Use a .csv or .xlsx file."})
    except (UnicodeDecodeError, csv.Error, zipfile.BadZipFile, KeyError):
        raise ValidationError({"file": "The file could not be read."})
    if not rows or len(rows) > MAX_ROWS:
        raise ValidationError({"file": f"Add between 1 and {MAX_ROWS} rows."})
    return [clean(row) for row in rows]


def find_id(queryset, name, label):
    if not name:
        return None
    record = queryset.filter(name__iexact=name).first()
    if not record:
        raise ValidationError({label: f"'{name}' was not found."})
    return record.pk


def to_payload(row, subject):
    kind = row.get("type", "").upper()
    correct = row.get("correct", "")
    payload = {
        "subject": subject.pk,
        "type": kind,
        "difficulty": row.get("difficulty", "").upper() or "MEDIUM",
        "text": row.get("text", ""),
        "marks": row.get("marks", ""),
        "negative_marks": row.get("negative_marks") or "0",
        "explanation": row.get("explanation", ""),
        "topic": find_id(subject.topics, row.get("topic"), "topic"),
        "category": find_id(
            QuestionCategory.objects.filter(subject=subject),
            row.get("category"),
            "category",
        ),
    }
    if kind in ("MCQ", "MSQ"):
        letters = {x.strip().upper() for x in correct.split(",")}
        payload["options"] = [
            {"text": row[f"option_{c}"], "is_correct": c.upper() in letters}
            for c in "abcdefgh"
            if row.get(f"option_{c}")
        ]
    elif kind == "TRUE_FALSE":
        value = {"true": True, "false": False}.get(correct.lower())
        payload["answer_key"] = {"correct": value}
    elif kind == "FILL_BLANK":
        payload["answer_key"] = {"accepted": correct.split("|")}
    elif kind in ("SHORT", "LONG"):
        payload["answer_key"] = {"rubric": correct}
    elif kind == "CODING":
        raise ValidationError({"type": "Add coding questions from the form."})
    return payload


def import_questions(request, upload, subject_id, dry_run):
    context = {"request": request}
    field = QuestionSerializer(context=context).fields["subject"]
    try:
        subject = field.run_validation(subject_id)
    except ValidationError as error:
        raise ValidationError({"subject": error.detail})

    valid, errors = [], []
    for number, row in enumerate(read_rows(upload), start=2):
        try:
            item = QuestionSerializer(
                data=to_payload(row, subject), context=context
            )
            item.is_valid(raise_exception=True)
            valid.append(item)
        except ValidationError as error:
            errors.append({"row": number, "errors": error.detail})

    created = 0
    if not dry_run and not errors:
        with transaction.atomic():
            for item in valid:
                item.save()
        created = len(valid)
    return {"valid": len(valid), "errors": errors, "created": created}