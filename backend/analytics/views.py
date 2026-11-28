from rest_framework import viewsets
from .models import InteractionLog
from .serializers import InteractionLogSerializer

class InteractionLogViewSet(viewsets.ModelViewSet):
    queryset = InteractionLog.objects.all()
    serializer_class = InteractionLogSerializer
    http_method_names = ['post']