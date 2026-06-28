from rest_framework import viewsets
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import Category, Product, CafeSettings
from .serializers import (
    CategorySerializer,
    ProductListSerializer,
    ProductDetailSerializer,
    CafeSettingsSerializer,
    MenuSerializer,
)


class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Category.objects.order_by("name")
    serializer_class = CategorySerializer
    permission_classes = [AllowAny]


class ProductViewSet(viewsets.ReadOnlyModelViewSet):
    permission_classes = [AllowAny]

    def get_queryset(self):
        return (
            Product.objects
            .filter(available=True)
            .select_related("category")
            .prefetch_related("images")
            .order_by("display_order", "name")
        )

    def get_serializer_class(self):
        if self.action == "retrieve":
            return ProductDetailSerializer
        return ProductListSerializer


class CafeSettingsAPIView(viewsets.ReadOnlyModelViewSet):
    queryset = CafeSettings.objects.all()
    serializer_class = CafeSettingsSerializer
    permission_classes = [AllowAny]


class MenuAPIView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        data = []

        categories = (
            Category.objects
            .prefetch_related("products__images")
            .order_by("name")
        )

        for category in categories:
            products = (
                category.products
                .filter(available=True)
                .order_by("display_order", "name")
            )

            serializer = MenuSerializer(
                {
                    "category": category,
                    "products": products,
                },
                context={"request": request},
            )

            data.append(serializer.data)

        return Response(data)



