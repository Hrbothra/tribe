from django.db.models import Q
from django.utils.decorators import method_decorator
from django.views.decorators.cache import cache_page
from rest_framework import viewsets, filters
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Tribe
from .serializers import TribeListSerializer, TribeFullSerializer

class TribeViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Tribe.objects.all().distinct()
    lookup_field = 'slug'
    filter_backends = [filters.SearchFilter]
    search_fields = [
        'name', 'region', 'tags', 'short_description', 'long_description',
        'timeline_events__title', 'timeline_events__description',
        'rulers__name', 'rulers__description',
        'foods__name', 'foods__description'
    ]

    def get_serializer_class(self):
        if self.action == 'full':
            return TribeFullSerializer
        return TribeListSerializer

    @method_decorator(cache_page(60 * 15))
    def list(self, request, *args, **kwargs):
        return super().list(request, *args, **kwargs)

    @method_decorator(cache_page(60 * 15))
    @action(detail=True, methods=['get'])
    def full(self, request, slug=None):
        tribe = self.get_object()
        serializer = self.get_serializer(tribe)
        return Response(serializer.data)

    @method_decorator(cache_page(60 * 15))
    @action(detail=True, methods=['get'])
    def similar(self, request, slug=None):
        tribe = self.get_object()
        # Find tribes with similar tags or region
        tags = [t.strip() for t in tribe.tags.split(',') if t.strip()]
        
        q_objects = Q(region=tribe.region)
        for tag in tags:
            q_objects |= Q(tags__icontains=tag)
            
        similar_tribes = Tribe.objects.filter(q_objects).exclude(id=tribe.id).distinct()[:3]
        
        # If not enough, just return some other tribes
        if similar_tribes.count() < 3:
            more_tribes = Tribe.objects.exclude(id=tribe.id).exclude(id__in=[t.id for t in similar_tribes])[:3 - similar_tribes.count()]
            similar_tribes = list(similar_tribes) + list(more_tribes)
            
        serializer = TribeListSerializer(similar_tribes, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def search(self, request):
        """
        Global search that returns tribes but could be extended to return specific entities
        """
        query = request.query_params.get('search', request.query_params.get('q', ''))
        if not query:
            return Response([])
            
        queryset = self.filter_queryset(self.get_queryset())
        serializer = TribeListSerializer(queryset, many=True)
        return Response(serializer.data)
