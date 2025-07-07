from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Task, Category, ContextEntry
from .serializers import TaskSerializer, CategorySerializer, ContextEntrySerializer
from .ai import analyze_context_and_suggest_tasks

class TaskViewSet(viewsets.ModelViewSet):
    queryset = Task.objects.all().order_by('-priority_score')
    serializer_class = TaskSerializer

    @action(detail=False, methods=['post'])
    def ai_suggestions(self, request):
        suggestions = analyze_context_and_suggest_tasks()
        return Response(suggestions)

class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer

class ContextEntryViewSet(viewsets.ModelViewSet):
    queryset = ContextEntry.objects.all()
    serializer_class = ContextEntrySerializer

# views.py (Django backend)
class TaskViewSet(viewsets.ModelViewSet):
    def create(self, request):
        # Stores the task in Supabase PostgreSQL

# views.py
@action(detail=False, methods=['post'])
def ai_suggestions(self, request):
    return Response(analyze_context_and_suggest_tasks())
