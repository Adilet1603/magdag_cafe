from django.contrib import admin
from django.utils.html import format_html

from .models import Category, Product, ProductImage, CafeSettings


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "name",
        "slug",
    )

    search_fields = (
        "name",
    )

    prepopulated_fields = {
        "slug": ("name",)
    }


class ProductImageInline(admin.TabularInline):
    model = ProductImage
    extra = 1

    fields = (
        "image_preview",
        "image",
        "is_primary",
        "display_order",
    )

    readonly_fields = (
        "image_preview",
    )

    ordering = (
        "display_order",
    )

    def image_preview(self, obj):
        if obj.pk and obj.image:
            return format_html(
                '<img src="{}" width="80" height="80" '
                'style="object-fit:cover;border-radius:8px;" />',
                obj.image.url
            )
        return "-"

    image_preview.short_description = "Предпросмотр"


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    inlines = [ProductImageInline]

    list_display = (
        "image_preview",
        "display_order",
        "name",
        "category",
        "price",
        "available",
        "is_featured",
        "updated_at",
    )

    list_filter = (
        "category",
        "available",
        "is_featured",
    )

    search_fields = (
        "name",
        "description",
    )

    list_editable = (
        "display_order",
        "price",
        "available",
        "is_featured",
    )

    ordering = (
        "display_order",
        "name",
    )

    list_per_page = 20

    fieldsets = (
        (
            "Основная информация",
            {
                "fields": (
                    "category",
                    "name",
                    "description",
                )
            },
        ),
        (
            "Стоимость",
            {
                "fields": (
                    "price",
                    "display_order",
                )
            },
        ),
        (
            "Отображение",
            {
                "fields": (
                    "available",
                    "is_featured",
                )
            },
        ),
    )

    def image_preview(self, obj):
        primary = obj.images.filter(is_primary=True).first()

        if primary and primary.image:
            return format_html(
                '<img src="{}" width="70" height="70" '
                'style="object-fit:cover;border-radius:8px;" />',
                primary.image.url
            )

        return "Нет фото"

    image_preview.short_description = "Фото"


@admin.register(CafeSettings)
class CafeSettingsAdmin(admin.ModelAdmin):

    list_display = (
        "logo_preview",
        "cafe_name",
        "phone",
        "whatsapp",
        "working_hours",
        "updated_at",
    )

    readonly_fields = (
        "logo_preview",
        "created_at",
        "updated_at",
    )

    fieldsets = (
        (
            "Основная информация",
            {
                "fields": (
                    "logo",
                    "logo_preview",
                    "cafe_name",
                    "description",
                )
            },
        ),
        (
            "Контакты",
            {
                "fields": (
                    "phone",
                    "whatsapp",
                    "email",
                )
            },
        ),
        (
            "Социальные сети",
            {
                "fields": (
                    "instagram",
                    "telegram",
                )
            },
        ),
        (
            "Адрес",
            {
                "fields": (
                    "address",
                    "google_maps",
                    "working_hours",
                )
            },
        ),
        (
            "Дополнительно",
            {
                "fields": (
                    "currency",
                    "created_at",
                    "updated_at",
                )
            },
        ),
    )

    def logo_preview(self, obj):
        if obj.pk and obj.logo:
            return format_html(
                '<img src="{}" width="120" style="border-radius:10px;" />',
                obj.logo.url,
            )
        return "Логотип отсутствует"

    logo_preview.short_description = "Логотип"

    def has_add_permission(self, request):
        return not CafeSettings.objects.exists()