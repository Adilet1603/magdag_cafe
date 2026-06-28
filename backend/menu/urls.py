from django.urls import include, path
from rest_framework.routers import DefaultRouter
from .views import MenuAPIView

from .views import (
    CategoryViewSet,
    ProductViewSet,
    CafeSettingsAPIView,
)

router = DefaultRouter()

router.register(
    "categories",
    CategoryViewSet,
    basename="categories",
)

router.register(
    "products",
    ProductViewSet,
    basename="products",
)

router.register(
    "settings",
    CafeSettingsAPIView,
    basename="settings",
)

urlpatterns = [
    path("", include(router.urls)),
    path("menu/", MenuAPIView.as_view(), name="menu",),
]