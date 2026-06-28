from rest_framework import serializers

from .models import (
    Category,
    Product,
    ProductImage,
    CafeSettings,
)

class CategorySerializer(serializers.ModelSerializer):

    class Meta:
        model = Category
        fields = (
            "id",
            "name",
            "slug",
        )


class ProductListSerializer(serializers.ModelSerializer):

    category = serializers.CharField(source="category.name")

    image = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = (
            "id",
            "name",
            "price",
            "image",
            "category",
            "is_featured",
        )

    def get_image(self, obj):
        primary = obj.images.filter(is_primary=True).first()

        if primary and primary.image:
            request = self.context.get("request")

            if request:
                return request.build_absolute_uri(primary.image.url)

            return primary.image.url

        return None

class CafeSettingsSerializer(serializers.ModelSerializer):

    logo = serializers.SerializerMethodField()

    class Meta:
        model = CafeSettings
        fields = (
            "cafe_name",
            "logo",
            "description",
            "phone",
            "whatsapp",
            "email",
            "instagram",
            "telegram",
            "address",
            "google_maps",
            "working_hours",
            "currency",
        )

    def get_logo(self, obj):
        if not obj.logo:
            return None

        request = self.context.get("request")

        if request:
            return request.build_absolute_uri(obj.logo.url)

        return obj.logo.url


class ProductImageSerializer(serializers.ModelSerializer):

    image = serializers.SerializerMethodField()

    class Meta:
        model = ProductImage
        fields = (
            "id",
            "image",
        )

    def get_image(self, obj):
        request = self.context.get("request")

        if request:
            return request.build_absolute_uri(obj.image.url)

        return obj.image.url


class ProductDetailSerializer(serializers.ModelSerializer):

    category = serializers.CharField(source="category.name")

    images = ProductImageSerializer(
        many=True,
        read_only=True,
    )

    class Meta:
        model = Product
        fields = (
            "id",
            "name",
            "description",
            "price",
            "category",
            "images",
            "is_featured",
        )


class MenuSerializer(serializers.Serializer):
    category = CategorySerializer()
    products = ProductListSerializer(many=True)