from django.urls import include, path
from rest_framework.routers import DefaultRouter
from .views import TaskViewSet, CategoryViewSet, ContextEntryViewSet

router = DefaultRouter()
router.register(r'tasks', TaskViewSet)
router.register(r'categories', CategoryViewSet)
router.register(r'context', ContextEntryViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
