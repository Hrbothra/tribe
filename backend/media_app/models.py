from django.db import models
from content.models import Tribe, Ruler, Food, TimelineEvent

class Image(models.Model):
    CATEGORY_CHOICES = [
        ('portrait', 'Portrait'),
        ('architecture', 'Architecture'),
        ('event', 'Event'),
        ('object', 'Object'),
    ]
    PRIORITY_CHOICES = [
        ('hero', 'Hero'),
        ('section', 'Section'),
        ('gallery', 'Gallery'),
    ]
    
    tribe = models.ForeignKey(Tribe, on_delete=models.CASCADE, related_name='media_images')
    url_high = models.URLField(max_length=500)
    url_medium = models.URLField(max_length=500, blank=True)
    url_low = models.URLField(max_length=500, blank=True)
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES, default='event')
    priority = models.CharField(max_length=50, choices=PRIORITY_CHOICES, default='gallery')
    caption = models.CharField(max_length=255, blank=True)
    
    # Optional links to specific entities
    ruler = models.OneToOneField(Ruler, on_delete=models.SET_NULL, null=True, blank=True, related_name='image')
    food = models.OneToOneField(Food, on_delete=models.SET_NULL, null=True, blank=True, related_name='image')
    timeline_event = models.OneToOneField(TimelineEvent, on_delete=models.SET_NULL, null=True, blank=True, related_name='image')

    def __str__(self):
        return f"{self.tribe.name} - {self.category} ({self.priority})"