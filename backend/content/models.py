from django.db import models

class Tribe(models.Model):
    name = models.CharField(max_length=100)
    slug = models.SlugField(unique=True)
    region = models.CharField(max_length=100)
    tags = models.CharField(max_length=255, blank=True, help_text="Comma separated tags")
    short_description = models.TextField(blank=True)
    long_description = models.TextField(blank=True)
    environment_config = models.JSONField(default=dict)

    def __str__(self):
        return self.name

class TimelineEvent(models.Model):
    tribe = models.ForeignKey(Tribe, on_delete=models.CASCADE, related_name='timeline_events')
    period_label = models.CharField(max_length=50)
    title = models.CharField(max_length=200)
    description = models.TextField()
    order_index = models.IntegerField(default=0)

    class Meta:
        ordering = ['order_index']

    def __str__(self):
        return f"{self.period_label} - {self.title}"

class Ruler(models.Model):
    tribe = models.ForeignKey(Tribe, on_delete=models.CASCADE, related_name='rulers')
    name = models.CharField(max_length=100)
    reign_period = models.CharField(max_length=100)
    description = models.TextField(blank=True)
    parent = models.ForeignKey('self', on_delete=models.SET_NULL, null=True, blank=True, related_name='children')

    def __str__(self):
        return self.name

class Food(models.Model):
    tribe = models.ForeignKey(Tribe, on_delete=models.CASCADE, related_name='foods')
    name = models.CharField(max_length=100)
    description = models.TextField()
    display_order = models.IntegerField(default=0)

    class Meta:
        ordering = ['display_order']

    def __str__(self):
        return self.name