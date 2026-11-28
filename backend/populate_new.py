import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')
django.setup()

from content.models import Tribe, TimelineEvent, Ruler, Food
from media_app.models import Image
from interaction.models import MapRegion, TimelineRegionMapping

def get_base_config(primary, secondary, accent, text_primary, text_secondary):
    return {
        "colors": {
            "bgBase": primary, "bgSection": secondary, "accent": accent,
            "accentSoft": accent + "80", "accentGlow": accent + "CC",
            "textPrimary": text_primary, "textSecondary": text_secondary, "textHighlight": "#FFFFFF"
        },
        "typography": { "headingFont": "'Syne', sans-serif", "bodyFont": "'Outfit', sans-serif", "letterSpacing": "normal" },
        "layout": { "sectionSpacing": "py-40", "density": "spacious" }
    }

def populate():
    Tribe.objects.all().delete()
    
    tribes = [
        {
            'slug': 'dogra', 'name': 'Dogra', 'region': 'North (Jammu)', 'tags': 'Royalty, Himalayan, Warriors',
            'short': 'A royal lineage from the Himalayas that blended Rajput, Kashmiri, and Mughal cultures.',
            'long': 'The Dogra dynasty (1846–1947) created a distinctive cultural environment where food and dress mirrored the region’s socio-political dynamics. Dressed in elaborate "Safa" turbans and "Churidar" pyjamas, the Dogra nobles established a legacy of mountain warfare and sophisticated diplomacy. Their culinary heritage is defined by the "Dhaam" community feast, where rich dishes like "Madra" and "Kalari" are served on sacred lotus leaf platters.',
            'colors': ('#0A0A0A', '#1A1A1A', '#3B82F6', '#F8F8F8', '#AAAAAA'),
            'map_regions': {'north': 'Jammu & Kashmir'},
            'timeline': [
                {'year': '1846', 'title': 'Dynasty Foundation', 'desc': 'Maharaja Gulab Singh unites Jammu, Kashmir, and Ladakh under the Treaty of Amritsar.', 'regions': ['north']},
                {'year': '1857', 'title': 'Cultural Patronage', 'desc': 'Maharaja Ranbir Singh begins a golden era of Sanskrit literature and Pahari miniature art.', 'regions': ['north']},
                {'year': '1885', 'title': 'Modern Infrastructure', 'desc': 'Maharaja Pratap Singh introduces the first motorable roads connecting the valley to the world.', 'regions': ['north']},
                {'year': '1925', 'title': 'The Last Sovereign', 'desc': 'Maharaja Hari Singh ascends the throne, navigating the complex era of Indian independence.', 'regions': ['north']}
            ],
            'rulers': [
                {'name': 'Maharaja Gulab Singh', 'reign': '1846-1857', 'desc': 'The master diplomat who founded the sovereign state of Jammu and Kashmir.', 'img': 'https://images.unsplash.com/photo-1598324789736-4861f89564a0?q=80&w=800'},
                {'name': 'Maharaja Ranbir Singh', 'reign': '1857-1885', 'parent': 'Maharaja Gulab Singh', 'desc': 'A scholar-king who introduced modern legal systems and patronized the arts.', 'img': 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800'},
                {'name': 'Maharaja Pratap Singh', 'reign': '1885-1925', 'parent': 'Maharaja Ranbir Singh', 'desc': 'A voracious eater and visionary who modernized the state’s communication.', 'img': 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800'},
                {'name': 'Maharaja Hari Singh', 'reign': '1925-1948', 'parent': 'Maharaja Pratap Singh', 'desc': 'The last sovereign ruler who integrated the state with the Union of India.', 'img': 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800'}
            ],
            'foods': [
                {'name': 'Dogra Madra', 'desc': 'A rich, milk-based preparation with dry fruits, served in traditional communal feasts.', 'img': 'https://images.unsplash.com/photo-1589113103503-4965ef84607c?q=80&w=400'},
                {'name': 'Kashmiri Kahwa', 'desc': 'A fragrant, saffron-infused green tea traditionally prepared in a copper Samovar.', 'img': 'https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=400'}
            ],
            'gallery': [
                'https://images.unsplash.com/photo-1621252327685-61884179339e?q=80&w=2000',
                'https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=2000'
            ]
        },
        {
            'slug': 'gond', 'name': 'Gond', 'region': 'Center (MP)', 'tags': 'Empire, Koitur, Dot-Art',
            'short': 'The Koitur people, rulers of the vast Gondwana region and masters of the "Tree of Life" art.',
            'long': 'The Gonds (Koitur) established powerful kingdoms in Chanda and Garha-Mandla, ruling Central India for centuries. Their spiritual philosophy, Koyapunem ("the way of nature"), is reflected in their globally celebrated art style defined by rhythmic patterns of dots and lines. Under the warrior queen Rani Durgavati, they mounted a heroic defense against Mughal expansion, solidifying their legacy as the masters of the 52 mountain forts.',
            'colors': ('#05081A', '#0D1126', '#10B981', '#F0FDF4', '#94A3B8'),
            'map_regions': {'central': 'Garha-Katanga'},
            'timeline': [
                {'year': '1200', 'title': 'Kingdom of Chanda', 'desc': 'Establishment of the first Gond kingdom with sophisticated irrigation and revenue systems.', 'regions': ['central']},
                {'year': '1513', 'title': 'Sangram Shah Expansion', 'desc': 'The dynasty reaches its peak, capturing 52 forts across Central India.', 'regions': ['central']},
                {'year': '1550', 'title': 'Rani Durgavati Era', 'desc': 'The warrior queen begins her reign, leading the Gond defense against Malwa and the Mughals.', 'regions': ['central']},
                {'year': '1910', 'title': 'Bastar Rebellion', 'desc': 'The Bhumkal rebellion: a heroic armed struggle against colonial forest management.', 'regions': ['central']}
            ],
            'rulers': [
                {'name': 'Sangram Shah', 'reign': '1513-1543', 'desc': 'The most powerful Gond king; he unified the 52 forts under one banner.', 'img': 'https://images.unsplash.com/photo-1582234372205-59f0f90e9e1c?q=80&w=800'},
                {'name': 'Dalpat Shah', 'reign': '1543-1550', 'parent': 'Sangram Shah', 'desc': 'Married the Chandel princess Durgavati, merging two great lineages.', 'img': 'https://images.unsplash.com/photo-1531123897727-8f129e16fd3c?q=80&w=800'},
                {'name': 'Rani Durgavati', 'reign': '1550-1564', 'parent': 'Dalpat Shah', 'desc': 'The legendary warrior regent who defeated the Sultan of Malwa.', 'img': 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=800'},
                {'name': 'Hriday Shah', 'reign': '1634-1668', 'parent': 'Rani Durgavati', 'desc': 'The last great patron of music and literature in the dynasty.', 'img': 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=800'}
            ],
            'foods': [{'name': 'Mahua Nectar', 'desc': 'A sacred spirit distilled from forest flowers, central to Gond social and spiritual rituals.', 'img': 'https://images.unsplash.com/photo-1516711434226-7c61f2371946?q=80&w=400'}],
            'gallery': [
                'https://images.unsplash.com/photo-1583088924610-85fb9d1512ec?q=80&w=2000',
                'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?q=80&w=2000'
            ]
        },
        {
            'slug': 'bhils', 'name': 'Bhils', 'region': 'West (Mewar)', 'tags': 'Archers, Bowmen, Ghoomar',
            'short': 'Legendary "Bowmen" and the original masters of the Aravallis, inseparable from the history of Mewar.',
            'long': 'The Bhils (Dravidian: billu, meaning bow) are one of India’s largest and oldest indigenous groups. They held such high status that no Rajput king of Mewar was crowned without a blood-tilak from a Bhil chief. Famous for the "Ghoomar" dance—a symbol of womanhood—and "Pithora" dot-paintings, they were the elite guerrilla forces that fought alongside Maharana Pratap.',
            'colors': ('#1A0B02', '#2B1405', '#F59E0B', '#FFF7ED', '#CFA380'),
            'map_regions': {'west': 'Aravali Range'},
            'timeline': [
                {'year': '1576', 'title': 'Battle of Haldighati', 'desc': 'Rana Punja leads Bhil archers in the historic battle alongside Maharana Pratap.', 'regions': ['west']},
                {'year': '1881', 'title': 'Social Reformation', 'desc': 'Govind Guru leads the Bhils in campaigning against colonial taxes and forced labor.', 'regions': ['west']},
                {'year': '1913', 'title': 'Mangarh Stand', 'desc': 'A tragic stand for tribal rights where 1,500 Bhils faced British aggression.', 'regions': ['west']},
                {'year': '1921', 'title': 'Tribal Unity', 'desc': 'Motilal Tejawat unites the Bhils and peasants against the tyrannical ways of the jagirdars.', 'regions': ['west']}
            ],
            'rulers': [
                {'name': 'Rana Harpal', 'reign': '1530-1550', 'desc': 'The first chief recognized with the royal title of "Rana" for his bravery.', 'img': 'https://images.unsplash.com/photo-1621252327685-61884179339e?q=80&w=800'},
                {'name': 'Rana Punja', 'reign': '1570s', 'desc': 'The legendary general who pioneered guerrilla tactics in the Aravalli hills.', 'img': 'https://images.unsplash.com/photo-1590483734724-383b85ad92be?q=80&w=800'},
                {'name': 'Rana Chandrabhan', 'reign': '1660-1680', 'parent': 'Rana Punja', 'desc': 'Defended the passes of the Aravallis against Aurangzeb.', 'img': 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800'}
            ],
            'foods': [{'name': 'Paniya Cakes', 'desc': 'Maize cakes roasted between medicinal leaves, a staple of Bhil mountain life.', 'img': 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?q=80&w=400'}],
            'gallery': [
                'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=2000',
                'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2000'
            ]
        },
        {
            'slug': 'santhal', 'name': 'Santhal', 'region': 'East (Jharkhand)', 'tags': 'Hul, Sohrai, Rhythmic',
            'short': 'Guardians of the land and leaders of the historic 1855 "Hul" rebellion against colonial rule.',
            'long': 'The Santhals possess an exceptionally organized social system. Their Sohrai murals are masterpieces of natural geometry. In 1855, led by the Murmu brothers, they mounted a total rebellion against British exploitation, forcing the creation of the Santhal Parganas district.',
            'colors': ('#1A0505', '#2A0D0D', '#EF4444', '#FEE2E2', '#A38B8B'),
            'map_regions': {'east': 'Chota Nagpur'},
            'timeline': [
                {'year': '1855', 'title': 'The Great Hul', 'desc': 'Sidhu and Kanhu Murmu declare a total rebellion against the British East India Company.', 'regions': ['east']},
                {'year': '1925', 'title': 'Ol Chiki Script', 'desc': 'Pandit Raghunath Murmu develops the unique Santhali writing system.', 'regions': ['east']}
            ],
            'rulers': [
                {'name': 'Sidhu Murmu', 'reign': '1855', 'desc': 'The visionary leader of the rebellion who claimed a divine mandate.', 'img': 'https://images.unsplash.com/photo-1505245208761-ba87355d10d7?q=80&w=800'},
                {'name': 'Kanhu Murmu', 'reign': '1855', 'parent': 'Sidhu Murmu', 'desc': 'The military commander who led the 10,000-strong rebel army.', 'img': 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800'}
            ],
            'foods': [{'name': 'Handia', 'desc': 'A traditional fermented rice beverage brewed with forest herbs.', 'img': 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?q=80&w=400'}],
            'gallery': [
                'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=2000',
                'https://images.unsplash.com/photo-1601614213961-c8c3682de963?q=80&w=2000'
            ]
        },
        {
            'slug': 'toda', 'name': 'Toda', 'region': 'South (Nilgiris)', 'tags': 'Pastoral, Sacred-Dairy, Munds',
            'short': 'An ancient pastoral community of the high Nilgiris, living in iconic barrel-vaulted "Munds".',
            'long': 'The Toda people live in hamlets called "Munds," consisting of unique thatched houses constructed in the shape of half-barrels. Their religion features the sacred buffalo; rituals are performed for all dairy activities in "Holy Dairies." They are world-renowned for Pukhoor embroidery, characterized by black-and-red geometric patterns on white cotton.',
            'colors': ('#0F172A', '#1E293B', '#F43F5E', '#F1F5F9', '#94A3B8'),
            'map_regions': {'south': 'Nilgiri Hills'},
            'timeline': [
                {'year': '1117', 'title': 'Hoysala Inscription', 'desc': 'Historical mention of the Toda as protectors of the "Blue Mountains".', 'regions': ['south']},
                {'year': '1822', 'title': 'European Discovery', 'desc': 'British explorers document the unique barrel-vaulted Toda architecture.', 'regions': ['south']},
                {'year': '2005', 'title': 'Embroidery GI Status', 'desc': 'Traditional Toda embroidery receives international protection for its unique geometric art.', 'regions': ['south']}
            ],
            'rulers': [
                {'name': 'Elder Onn', 'reign': 'Ancestral', 'desc': 'The first patriarch who set the laws of the sacred dairy.', 'img': 'https://images.unsplash.com/photo-1596720426673-e4e14290f0cc?q=80&w=800'},
                {'name': 'Mund Keeper', 'reign': 'Hereditary', 'parent': 'Elder Onn', 'desc': 'The guardian of the sacred temple and the holy buffalo herd.', 'img': 'https://images.unsplash.com/photo-1588663803130-1557342797e9?q=80&w=800'}
            ],
            'foods': [{'name': 'Sacred Buffalo Milk', 'desc': 'Consumed in various forms: butter, buttermilk, and yogurt, central to daily ritual life.', 'img': 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=400'}],
            'gallery': [
                'https://images.unsplash.com/photo-1596720426673-e4e14290f0cc?q=80&w=2000',
                'https://images.unsplash.com/photo-1533230676451-b0db42337dc0?q=80&w=2000'
            ]
        }
    ]

    for t in tribes:
        obj = Tribe.objects.create(slug=t['slug'], name=t['name'], region=t['region'], tags=t['tags'], short_description=t['short'], long_description=t['long'], environment_config=get_base_config(*t['colors']))
        Image.objects.create(tribe=obj, url_high=t['gallery'][0], category='portrait', priority='hero')
        regions = {rid: MapRegion.objects.create(tribe=obj, region_id=rid, name=rname) for rid, rname in t['map_regions'].items()}
        for i, ev in enumerate(t['timeline']):
            te = TimelineEvent.objects.create(tribe=obj, period_label=ev['year'], title=ev['title'], description=ev['desc'], order_index=i+1)
            for rid in ev['regions']: TimelineRegionMapping.objects.create(timeline_event=te, map_region=regions[rid])
        rm = {}
        for r in t['rulers']:
            p = rm.get(r.get('parent'))
            ins = Ruler.objects.create(tribe=obj, name=r['name'], reign_period=r['reign'], description=r['desc'], parent=p)
            rm[r['name']] = ins
            Image.objects.create(tribe=obj, ruler=ins, url_high=r['img'])
        for i, f in enumerate(t['foods']):
            fo = Food.objects.create(tribe=obj, name=f['name'], description=f['desc'], display_order=i+1)
            Image.objects.create(tribe=obj, food=fo, url_high=f['img'])

    print("Final platform data populated for North, South, East, West, Center.")

if __name__ == '__main__':
    populate()
