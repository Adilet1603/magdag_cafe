from django.db import models
from django.db import transaction
from .validators import validate_image_size, validate_image_extension
from django.core.exceptions import ValidationError

class Category(models.Model):
    name = models.CharField(
        max_length=100,
        unique=True,
        verbose_name="Название"
    )

    slug = models.SlugField(
        unique=True,
        verbose_name="Slug"
    )

    class Meta:
        verbose_name = "Категория"
        verbose_name_plural = "Категории"
        ordering = ["name"]

    def __str__(self):
        return self.name


class Product(models.Model):
    category = models.ForeignKey(
        Category,
        on_delete=models.CASCADE,
        related_name="products",
        verbose_name="Категория"
    )

    name = models.CharField(
        max_length=255,
        verbose_name="Название"
    )

    description = models.TextField(
        blank=True,
        verbose_name="Описание"
    )

    price = models.DecimalField(
        max_digits=8,
        decimal_places=2,
        verbose_name="Цена"
    )

    display_order = models.PositiveIntegerField(
        default=0,
        verbose_name="Порядок отображения"
    )

    available = models.BooleanField(
        default=True,
        verbose_name="Доступно"
    )

    is_featured = models.BooleanField(
        default=False,
        verbose_name="Популярное"
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    updated_at = models.DateTimeField(
        auto_now=True
    )

    class Meta:
        verbose_name = "Блюдо"
        verbose_name_plural = "Блюда"
        ordering = ["display_order", "name"]

    def __str__(self):
        return self.name


from django.db import models
from django.db import transaction


class ProductImage(models.Model):
    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name="images",
        verbose_name="Блюдо"
    )

    image = models.ImageField(
        upload_to="products/",
        validators=[
            validate_image_size,
            validate_image_extension,
        ],
        verbose_name="Фото",
    )

    is_primary = models.BooleanField(
        default=False,
        verbose_name="Главное фото"
    )

    display_order = models.PositiveIntegerField(
        default=0,
        verbose_name="Порядок"
    )

    class Meta:
        verbose_name = "Фотография блюда"
        verbose_name_plural = "Фотографии блюд"
        ordering = ["display_order", "id"]

    def __str__(self):
        return f"{self.product.name} ({self.display_order})"

    @transaction.atomic
    def save(self, *args, **kwargs):
        super().save(*args, **kwargs)

        images = self.product.images.order_by("display_order", "id")

        # Первая фотография автоматически становится главной
        if images.count() == 1:
            if not self.is_primary:
                self.is_primary = True
                super().save(update_fields=["is_primary"])
            return

        # Если выбрали новое главное фото
        if self.is_primary:
            images.exclude(pk=self.pk).update(is_primary=False)

        # Если случайно нет главного фото
        elif not images.filter(is_primary=True).exists():
            self.is_primary = True
            super().save(update_fields=["is_primary"])

    @transaction.atomic
    def delete(self, *args, **kwargs):
        product = self.product
        was_primary = self.is_primary

        super().delete(*args, **kwargs)

        if was_primary:
            next_image = product.images.order_by("display_order", "id").first()

            if next_image:
                next_image.is_primary = True
                next_image.save(update_fields=["is_primary"])



class CafeSettings(models.Model):
    cafe_name = models.CharField(
        max_length=255,
        verbose_name="Название кафе"
    )

    logo = models.ImageField(
        upload_to="cafe/",
        validators=[
            validate_image_size,
            validate_image_extension,
        ],
        blank=True,
        null=True,
        verbose_name="Логотип"
    )

    description = models.TextField(
        blank=True,
        verbose_name="Описание"
    )

    phone = models.CharField(
        max_length=30,
        verbose_name="Телефон"
    )

    whatsapp = models.CharField(
        max_length=30,
        verbose_name="WhatsApp"
    )

    email = models.EmailField(
        blank=True,
        verbose_name="Email"
    )

    instagram = models.URLField(
        blank=True,
        verbose_name="Instagram"
    )

    telegram = models.URLField(
        blank=True,
        verbose_name="Telegram"
    )

    address = models.CharField(
        max_length=500,
        verbose_name="Адрес"
    )

    google_maps = models.URLField(
        blank=True,
        verbose_name="Google Maps"
    )

    working_hours = models.CharField(
        max_length=255,
        verbose_name="Часы работы"
    )

    currency = models.CharField(
        max_length=10,
        default="сом",
        verbose_name="Валюта"
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    updated_at = models.DateTimeField(
        auto_now=True
    )

    class Meta:
        verbose_name = "Настройки кафе"
        verbose_name_plural = "Настройки кафе"

    def __str__(self):
        return self.cafe_name

    def clean(self):
        from django.core.exceptions import ValidationError

        errors = {}

        if not self.phone:
            errors["phone"] = "Укажите номер телефона."

        if not self.whatsapp:
            errors["whatsapp"] = "Укажите номер WhatsApp."

        if not self.address:
            errors["address"] = "Укажите адрес кафе."

        if not self.working_hours:
            errors["working_hours"] = "Укажите часы работы."

        if errors:
            raise ValidationError(errors)