from rest_framework.exceptions import ValidationError

LANGUAGES = ("python", "java", "cpp", "c", "javascript")


def fail(field, message):
    raise ValidationError({field: message})


def clean_content(kind, data):
    """Checks type-specific content and returns a clean answer key."""
    key = data.get("answer_key") or {}
    options = data.get("options") or []
    cases = data.get("test_cases") or []

    if kind not in ("MCQ", "MSQ") and options:
        fail("options", "This question type has no options.")
    if kind != "CODING" and cases:
        fail("test_cases", "Only coding questions have test cases.")

    if kind in ("MCQ", "MSQ"):
        correct = sum(1 for o in options if o["is_correct"])
        if not 2 <= len(options) <= 8:
            fail("options", "Add between 2 and 8 options.")
        if kind == "MCQ" and correct != 1:
            fail("options", "Mark exactly one correct option.")
        if correct < 1:
            fail("options", "Mark at least one correct option.")
        return {}

    if kind == "TRUE_FALSE":
        if not isinstance(key.get("correct"), bool):
            fail("answer_key", "Set 'correct' to true or false.")
        return {"correct": key["correct"]}

    if kind == "FILL_BLANK":
        accepted = key.get("accepted")
        if not isinstance(accepted, list):
            fail("answer_key", "Add a list of accepted answers.")
        accepted = [str(a).strip() for a in accepted if str(a).strip()]
        if not accepted:
            fail("answer_key", "Add at least one accepted answer.")
        return {
            "accepted": accepted,
            "case_sensitive": bool(key.get("case_sensitive", False)),
        }

    if kind in ("SHORT", "LONG"):
        rubric = str(key.get("rubric", "")).strip()
        if not rubric:
            fail("answer_key", "Add evaluation criteria (rubric).")
        return {"rubric": rubric}

    if key.get("language") not in LANGUAGES:
        fail("answer_key", f"Language must be one of: {', '.join(LANGUAGES)}.")
    if not any(not c["is_hidden"] for c in cases):
        fail("test_cases", "Add at least one sample (visible) test case.")
    fields = ("language", "input_format", "output_format", "constraints")
    return {name: str(key.get(name, "")) for name in fields}