from django.db import models
from content.models import Tribe, TimelineEvent

class MapRegion(models.Model):
    tribe = models.ForeignKey(Tribe, on_delete=models.CASCADE, related_name='map_regions')
    region_id = models.CharField(max_length=50, help_text="SVG path ID (e.g. 'north', 'south')")
    name = models.CharField(max_length=100)

    def __str__(self):
        return f"{self.name} ({self.region_id})"

class TimelineRegionMapping(models.Model):
    timeline_event = models.ForeignKey(TimelineEvent, on_delete=models.CASCADE, related_name='region_mappings')
    map_region = models.ForeignKey(MapRegion, on_delete=models.CASCADE)

    def __str__(self):
        return f"{self.timeline_event} -> {self.map_region.region_id}"