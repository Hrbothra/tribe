from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import InteractionLogViewSet

router = DefaultRouter()
router.register(r'logs', InteractionLogViewSet, basename='log')

urlpatterns = [
    path('', include(router.urls)),
]