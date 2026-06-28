import os

from django.core.exceptions import ValidationError


MAX_IMAGE_SIZE = 10 * 1024 * 1024  # 10 MB

ALLOWED_EXTENSIONS = (
    ".jpg",
    ".jpeg",
    ".png",
    ".webp",
)


def validate_image_size(image):
    if image.size > MAX_IMAGE_SIZE:
        raise ValidationError(
            "Максимальный размер изображения — 10 МБ."
        )


def validate_image_extension(image):
    extension = os.path.splitext(image.name)[1].lower()

    if extension not in ALLOWED_EXTENSIONS:
        raise ValidationError(
            "Разрешены только изображения форматов JPG, JPEG, PNG и WEBP."
        )