import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')
django.setup()

from tribes.models import Tribe, TimelineEvent, Ruler, Food, GalleryImage

def populate():
    # Bonda Theme Configuration
    bonda_config = {
        "background": {
            "primary": "#1C0A0A",
            "secondary": "#2A0F0F",
            "overlayGradient": "to bottom, from-bg-primary/90 to-transparent",
            "texture": "grain-dark"
        },
        "typography": {
            "headingFont": "'Syne', sans-serif",
            "bodyFont": "'Outfit', sans-serif",
            "headingWeight": "700",
            "letterSpacing": "normal",
            "maxWidth": "650px"
        },
        "spacing": {
            "sectionPadding": "py-24",
            "verticalSpacing": "space-y-16",
            "density": "compact"
        },
        "motion": {
            "duration": { "fast": 0.3, "medium": 0.4, "slow": 0.6 },
            "type": "fade",
            "hoverIntensity": "subtle"
        },
        "surface": {
            "cardStyle": "elevated",
            "shadowIntensity": "soft",
            "borderUsage": "highlighted"
        },
        "colors": {
            "bgBase": "#1C0A0A",
            "bgSection": "#2A0F0F",
            "bgOverlay": "from-bg-primary/90 to-transparent",
            "textPrimary": "#FDEDED",
            "textSecondary": "#D6BABA",
            "textHighlight": "#7F1D1D",
            "accent": "#7F1D1D",
            "accentSoft": "#9E3B3B",
            "accentGlow": "#BE4B4B"
        },
        "layout": {
            "contentWidth": {
                "narrow": "max-w-lg",
                "medium": "max-w-xl",
                "full": "max-w-4xl"
            },
            "sectionLayout": {
                "imageLeft": "grid grid-cols-1 gap-8 md:grid-cols-2 md:items-center",
                "imageRight": "grid grid-cols-1 gap-8 md:grid-cols-2 md:grid-cols-reverse md:items-center",
                "fullWidthImage": "flex items-center justify-center",
                "gridBlock": "grid gap-8"
            }
        }
    }

    bonda, created = Tribe.objects.get_or_create(
        slug='bonda',
        defaults={
            'name': 'Bonda',
            'region': 'Odisha',
            'description': 'Living in isolation for millennia, the Bonda tribe retains some of the most ancient cultural practices in the subcontinent.',
            'hero_image_url': 'https://images.unsplash.com/photo-1533230676451-b0db42337dc0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
            'environment_config': bonda_config,
            'accent_color': '#7F1D1D'
        }
    )

    if created:
        TimelineEvent.objects.create(tribe=bonda, period_label='500 BC', title='Ancient Migration', description='Ancestors settled in the isolated hills of Odisha.', order_index=1, associated_regions=['east'])
        TimelineEvent.objects.create(tribe=bonda, period_label='1500 AD', title='Tribal Sovereignty', description='Established a unique self-governing social structure.', order_index=2, associated_regions=['east'])
        TimelineEvent.objects.create(tribe=bonda, period_label='1947 AD', title='Cultural Preservation', description='Recognized as a protected indigenous community.', order_index=3, associated_regions=['east'])

        r1 = Ruler.objects.create(tribe=bonda, name='Elder Soma', reign_period='Pre-Colonial', image_url='https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=200&q=80')
        r2 = Ruler.objects.create(tribe=bonda, name='Chief Badu', reign_period='Early 1900s', image_url='https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80', parent=r1)
        Ruler.objects.create(tribe=bonda, name='Lokanatha', reign_period='Mid 1900s', image_url='https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80', parent=r2)
        Ruler.objects.create(tribe=bonda, name='Matriarch Devi', reign_period='Social Leader', image_url='https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80', parent=r1)

        Food.objects.create(tribe=bonda, name='Pakhala', description='Traditional fermented rice dish.', image_url='https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80', display_order=1)
        Food.objects.create(tribe=bonda, name='Red Ant Chutney', description='Piquant delicacy from the forest.', image_url='https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80', display_order=2)
        Food.objects.create(tribe=bonda, name='Millet Porridge', description='Nutritious staple for highlanders.', image_url='https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80', display_order=3)
        Food.objects.create(tribe=bonda, name='Bamboo Shoots', description='Earthy flavors preserved for seasons.', image_url='https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=400&q=80', display_order=4)

        for i in range(1, 7):
            GalleryImage.objects.create(tribe=bonda, image_url=f'https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80&sig={i}', caption=f'Archive Image {i}', order_index=i)
        
    print("Database populated.")

if __name__ == '__main__':
    populate()