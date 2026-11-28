from rest_framework import serializers
from .models import Tribe, TimelineEvent, Ruler, Food
from media_app.models import Image
from interaction.models import MapRegion, TimelineRegionMapping

class ImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = Image
        fields = ['id', 'url_high', 'url_medium', 'url_low', 'category', 'priority', 'caption']

class MapRegionSerializer(serializers.ModelSerializer):
    class Meta:
        model = MapRegion
        fields = ['region_id', 'name']

class TimelineEventSerializer(serializers.ModelSerializer):
    image = ImageSerializer(read_only=True)
    regions = serializers.SerializerMethodField()

    class Meta:
        model = TimelineEvent
        fields = ['id', 'period_label', 'title', 'description', 'order_index', 'image', 'regions']

    def get_regions(self, obj):
        mappings = TimelineRegionMapping.objects.filter(timeline_event=obj)
        return [m.map_region.region_id for m in mappings]

class RulerSerializer(serializers.ModelSerializer):
    image = ImageSerializer(read_only=True)
    children = serializers.SerializerMethodField()

    class Meta:
        model = Ruler
        fields = ['id', 'name', 'reign_period', 'description', 'image', 'children']

    def get_children(self, obj):
        if obj.children.exists():
            return RulerSerializer(obj.children.all(), many=True).data
        return []

class FoodSerializer(serializers.ModelSerializer):
    image = ImageSerializer(read_only=True)

    class Meta:
        model = Food
        fields = ['id', 'name', 'description', 'display_order', 'image']

class TribeListSerializer(serializers.ModelSerializer):
    hero_image = serializers.SerializerMethodField()

    class Meta:
        model = Tribe
        fields = ['id', 'name', 'slug', 'region', 'tags', 'short_description', 'hero_image']

    def get_hero_image(self, obj):
        img = obj.media_images.filter(priority='hero').first()
        if img:
            return ImageSerializer(img).data
        return None

class TribeFullSerializer(serializers.ModelSerializer):
    timeline_events = TimelineEventSerializer(many=True, read_only=True)
    rulers = serializers.SerializerMethodField()
    foods = FoodSerializer(many=True, read_only=True)
    media_images = ImageSerializer(many=True, read_only=True)
    map_regions = MapRegionSerializer(many=True, read_only=True)

    class Meta:
        model = Tribe
        fields = [
            'id', 'name', 'slug', 'region', 'tags', 'short_description', 'long_description',
            'environment_config', 'timeline_events', 'rulers', 'foods', 'media_images', 'map_regions'
        ]

    def get_rulers(self, obj):
        root_rulers = obj.rulers.filter(parent__isnull=True)
        return RulerSerializer(root_rulers, many=True).data