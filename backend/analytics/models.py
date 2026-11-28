from django.db import models

class InteractionLog(models.Model):
    ACTION_CHOICES = [
        ('page_view', 'Page View'),
        ('timeline_scroll', 'Timeline Scroll'),
        ('food_ring_hover', 'Food Ring Hover'),
        ('family_tree_expand', 'Family Tree Expand'),
        ('search', 'Search')
    ]
    
    action_type = models.CharField(max_length=50, choices=ACTION_CHOICES)
    tribe_slug = models.CharField(max_length=100, blank=True, null=True)
    details = models.JSONField(default=dict)
    timestamp = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-timestamp']

    def __str__(self):
        return f"{self.action_type} at {self.timestamp}"