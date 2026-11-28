export interface TribeData {
  id: number;
  name: string;
  slug: string;
  region: string;
  tags: string;
  short_description: string;
  long_description?: string;
  hero_image?: {
    url_high: string;
  };
  environment_config?: any;
  timeline_events?: any[];
  rulers?: any[];
  foods?: any[];
  media_images?: any[];
  map_regions?: any[];
}

const getBaseConfig = (primary: string, secondary: string, accent: string, text_primary: string, text_secondary: string) => ({
  colors: {
    bgBase: primary,
    bgSection: secondary,
    accent: accent,
    accentSoft: accent + "80",
    accentGlow: accent + "CC",
    textPrimary: text_primary,
    textSecondary: text_secondary,
    textHighlight: "#FFFFFF"
  },
  typography: {
    headingFont: "'Syne', sans-serif",
    bodyFont: "'Outfit', sans-serif",
    letterSpacing: "normal"
  },
  layout: {
    sectionSpacing: "py-40",
    density: "spacious"
  }
});

const bondaConfig = {
  background: {
    primary: "#1C0A0A",
    secondary: "#2A0F0F",
    overlayGradient: "to bottom, from-bg-primary/90 to-transparent",
    texture: "grain-dark"
  },
  typography: {
    headingFont: "'Syne', sans-serif",
    bodyFont: "'Outfit', sans-serif",
    headingWeight: "700",
    letterSpacing: "normal",
    maxWidth: "650px"
  },
  spacing: {
    sectionPadding: "py-24",
    verticalSpacing: "space-y-16",
    density: "compact"
  },
  motion: {
    duration: { fast: 0.3, medium: 0.4, slow: 0.6 },
    type: "fade",
    hoverIntensity: "subtle"
  },
  surface: {
    cardStyle: "elevated",
    shadowIntensity: "soft",
    borderUsage: "highlighted"
  },
  colors: {
    bgBase: "#1C0A0A",
    bgSection: "#2A0F0F",
    bgOverlay: "from-bg-primary/90 to-transparent",
    textPrimary: "#FDEDED",
    textSecondary: "#D6BABA",
    textHighlight: "#7F1D1D",
    accent: "#7F1D1D",
    accentSoft: "#9E3B3B",
    accentGlow: "#BE4B4B"
  },
  layout: {
    contentWidth: {
      narrow: "max-w-lg",
      medium: "max-w-xl",
      full: "max-w-4xl"
    },
    sectionLayout: {
      imageLeft: "grid grid-cols-1 gap-8 md:grid-cols-2 md:items-center",
      imageRight: "grid grid-cols-1 gap-8 md:grid-cols-2 md:grid-cols-reverse md:items-center",
      fullWidthImage: "flex items-center justify-center",
      gridBlock: "grid gap-8"
    }
  }
};

// Retained as a draft palette reference for the future content migration.
void bondaConfig;

export const tribesData: Record<string, TribeData> = {
  'dogra': {
    id: 1,
    slug: 'dogra',
    name: 'Dogra',
    region: 'North (Jammu)',
    tags: 'Royalty, Himalayan, Warriors',
    short_description: 'A royal lineage from the Himalayas that blended Rajput, Kashmiri, and Mughal cultures.',
    long_description: 'The Dogra dynasty (1846–1947) created a distinctive cultural environment where food and dress mirrored the region’s socio-political dynamics. Dressed in elaborate "Safa" turbans and "Churidar" pyjamas, the Dogra nobles established a legacy of mountain warfare and sophisticated diplomacy. Their culinary heritage is defined by the "Dhaam" community feast, where rich dishes like "Madra" and "Kalari" are served on sacred lotus leaf platters.',
    environment_config: getBaseConfig('#0A0A0A', '#1A1A1A', '#3B82F6', '#F8F8F8', '#AAAAAA'),
    hero_image: { url_high: 'https://images.unsplash.com/photo-1621252327685-61884179339e?q=80&w=2000' },
    timeline_events: [
      { id: 1, period_label: '1846', title: 'Dynasty Foundation', description: 'Maharaja Gulab Singh unites Jammu, Kashmir, and Ladakh under the Treaty of Amritsar.', regions: ['north'] },
      { id: 2, period_label: '1857', title: 'Cultural Patronage', description: 'Maharaja Ranbir Singh begins a golden era of Sanskrit literature and Pahari miniature art.', regions: ['north'] },
      { id: 3, period_label: '1885', title: 'Modern Infrastructure', description: 'Maharaja Pratap Singh introduces the first motorable roads connecting the valley to the world.', regions: ['north'] },
      { id: 4, period_label: '1925', title: 'The Last Sovereign', description: 'Maharaja Hari Singh ascends the throne, navigating the complex era of Indian independence.', regions: ['north'] }
    ],
    rulers: [
      { id: 1, name: 'Maharaja Gulab Singh', reign_period: '1846-1857', description: 'The master diplomat who founded the sovereign state of Jammu and Kashmir.', image: { url_high: 'https://images.unsplash.com/photo-1598324789736-4861f89564a0?q=80&w=800' } },
      { id: 2, name: 'Maharaja Ranbir Singh', reign_period: '1857-1885', description: 'A scholar-king who introduced modern legal systems and patronized the arts.', image: { url_high: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800' } },
      { id: 3, name: 'Maharaja Pratap Singh', reign_period: '1885-1925', description: 'A voracious eater and visionary who modernized the state’s communication.', image: { url_high: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800' } },
      { id: 4, name: 'Maharaja Hari Singh', reign_period: '1925-1948', description: 'The last sovereign ruler who integrated the state with the Union of India.', image: { url_high: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800' } }
    ],
    foods: [
      { id: 1, name: 'Dogra Madra', description: 'A rich, milk-based preparation with dry fruits, served in traditional communal feasts.', image: { url_high: 'https://images.unsplash.com/photo-1589113103503-4965ef84607c?q=80&w=400' } },
      { id: 2, name: 'Kashmiri Kahwa', description: 'A fragrant, saffron-infused green tea traditionally prepared in a copper Samovar.', image: { url_high: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=400' } }
    ],
    media_images: [
      { id: 1, url_high: 'https://images.unsplash.com/photo-1621252327685-61884179339e?q=80&w=2000', priority: 'hero' },
      { id: 2, url_high: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=2000', priority: 'gallery', caption: 'Dogra Architecture' }
    ]
  },
  'gond': {
    id: 2,
    slug: 'gond',
    name: 'Gond',
    region: 'Center (MP)',
    tags: 'Empire, Koitur, Dot-Art',
    short_description: 'The Koitur people, rulers of the vast Gondwana region and masters of the "Tree of Life" art.',
    long_description: 'The Gonds (Koitur) established powerful kingdoms in Chanda and Garha-Mandla, ruling Central India for centuries. Their spiritual philosophy, Koyapunem ("the way of nature"), is reflected in their globally celebrated art style defined by rhythmic patterns of dots and lines. Under the warrior queen Rani Durgavati, they mounted a heroic defense against Mughal expansion, solidifying their legacy as the masters of the 52 mountain forts.',
    environment_config: getBaseConfig('#05081A', '#0D1126', '#10B981', '#F0FDF4', '#94A3B8'),
    hero_image: { url_high: 'https://images.unsplash.com/photo-1583088924610-85fb9d1512ec?q=80&w=2000' },
    timeline_events: [
      { id: 5, period_label: '1200', title: 'Kingdom of Chanda', description: 'Establishment of the first Gond kingdom with sophisticated irrigation and revenue systems.', regions: ['central'] },
      { id: 6, period_label: '1513', title: 'Sangram Shah Expansion', description: 'The dynasty reaches its peak, capturing 52 forts across Central India.', regions: ['central'] },
      { id: 7, period_label: '1550', title: 'Rani Durgavati Era', description: 'The warrior queen begins her reign, leading the Gond defense against Malwa and the Mughals.', regions: ['central'] },
      { id: 8, period_label: '1910', title: 'Bastar Rebellion', description: 'The Bhumkal rebellion: a heroic armed struggle against colonial forest management.', regions: ['central'] }
    ],
    rulers: [
      { id: 5, name: 'Sangram Shah', reign_period: '1513-1543', description: 'The most powerful Gond king; he unified the 52 forts under one banner.', image: { url_high: 'https://images.unsplash.com/photo-1582234372205-59f0f90e9e1c?q=80&w=800' } },
      { id: 6, name: 'Dalpat Shah', reign_period: '1543-1550', description: 'Married the Chandel princess Durgavati, merging two great lineages.', image: { url_high: 'https://images.unsplash.com/photo-1531123897727-8f129e16fd3c?q=80&w=800' } },
      { id: 7, name: 'Rani Durgavati', reign_period: '1550-1564', description: 'The legendary warrior regent who defeated the Sultan of Malwa.', image: { url_high: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=800' } },
      { id: 8, name: 'Hriday Shah', reign_period: '1634-1668', description: 'The last great patron of music and literature in the dynasty.', image: { url_high: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=800' } }
    ],
    foods: [
      { id: 3, name: 'Mahua Nectar', description: 'A sacred spirit distilled from forest flowers, central to Gond social and spiritual rituals.', image: { url_high: 'https://images.unsplash.com/photo-1516711434226-7c61f2371946?q=80&w=400' } }
    ],
    media_images: [
      { id: 3, url_high: 'https://images.unsplash.com/photo-1583088924610-85fb9d1512ec?q=80&w=2000', priority: 'hero' },
      { id: 4, url_high: 'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?q=80&w=2000', priority: 'gallery', caption: 'Gond Art' }
    ]
  },
  'bhils': {
    id: 3,
    slug: 'bhils',
    name: 'Bhils',
    region: 'West (Mewar)',
    tags: 'Archers, Bowmen, Ghoomar',
    short_description: 'Legendary "Bowmen" and the original masters of the Aravallis, inseparable from the history of Mewar.',
    long_description: 'The Bhils (Dravidian: billu, meaning bow) are one of India’s largest and oldest indigenous groups. They held such high status that no Rajput king of Mewar was crowned without a blood-tilak from a Bhil chief. Famous for the "Ghoomar" dance—a symbol of womanhood—and "Pithora" dot-paintings, they were the elite guerrilla forces that fought alongside Maharana Pratap.',
    environment_config: getBaseConfig('#1A0B02', '#2B1405', '#F59E0B', '#FFF7ED', '#CFA380'),
    hero_image: { url_high: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=2000' },
    timeline_events: [
      { id: 9, period_label: '1576', title: 'Battle of Haldighati', description: 'Rana Punja leads Bhil archers in the historic battle alongside Maharana Pratap.', regions: ['west'] },
      { id: 10, period_label: '1881', title: 'Social Reformation', description: 'Govind Guru leads the Bhils in campaigning against colonial taxes and forced labor.', regions: ['west'] },
      { id: 11, period_label: '1913', title: 'Mangarh Stand', description: 'A tragic stand for tribal rights where 1,500 Bhils faced British aggression.', regions: ['west'] },
      { id: 12, period_label: '1921', title: 'Tribal Unity', description: 'Motilal Tejawat unites the Bhils and peasants against the tyrannical ways of the jagirdars.', regions: ['west'] }
    ],
    rulers: [
      { id: 9, name: 'Rana Harpal', reign_period: '1530-1550', description: 'The first chief recognized with the royal title of "Rana" for his bravery.', image: { url_high: 'https://images.unsplash.com/photo-1621252327685-61884179339e?q=80&w=800' } },
      { id: 10, name: 'Rana Punja', reign_period: '1570s', description: 'The legendary general who pioneered guerrilla tactics in the Aravalli hills.', image: { url_high: 'https://images.unsplash.com/photo-1590483734724-383b85ad92be?q=80&w=800' } },
      { id: 11, name: 'Rana Chandrabhan', reign_period: '1660-1680', description: 'Defended the passes of the Aravallis against Aurangzeb.', image: { url_high: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800' } }
    ],
    foods: [
      { id: 4, name: 'Paniya Cakes', description: 'Maize cakes roasted between medicinal leaves, a staple of Bhil mountain life.', image: { url_high: 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?q=80&w=400' } }
    ],
    media_images: [
      { id: 5, url_high: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=2000', priority: 'hero' },
      { id: 6, url_high: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2000', priority: 'gallery', caption: 'Bhil Life' }
    ]
  },
  'santhal': {
    id: 4,
    slug: 'santhal',
    name: 'Santhal',
    region: 'East (Jharkhand)',
    tags: 'Hul, Sohrai, Rhythmic',
    short_description: 'Guardians of the land and leaders of the historic 1855 "Hul" rebellion against colonial rule.',
    long_description: 'The Santhals possess an exceptionally organized social system. Their Sohrai murals are masterpieces of natural geometry. In 1855, led by the Murmu brothers, they mounted a total rebellion against British exploitation, forcing the creation of the Santhal Parganas district.',
    environment_config: getBaseConfig('#1A0505', '#2A0D0D', '#EF4444', '#FEE2E2', '#A38B8B'),
    hero_image: { url_high: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=2000' },
    timeline_events: [
      { id: 13, period_label: '1855', title: 'The Great Hul', description: 'Sidhu and Kanhu Murmu declare a total rebellion against the British East India Company.', regions: ['east'] },
      { id: 14, period_label: '1925', title: 'Ol Chiki Script', description: 'Pandit Raghunath Murmu develops the unique Santhali writing system.', regions: ['east'] }
    ],
    rulers: [
      { id: 12, name: 'Sidhu Murmu', reign_period: '1855', description: 'The visionary leader of the rebellion who claimed a divine mandate.', image: { url_high: 'https://images.unsplash.com/photo-1505245208761-ba87355d10d7?q=80&w=800' } },
      { id: 13, name: 'Kanhu Murmu', reign_period: '1855', description: 'The military commander who led the 10,000-strong rebel army.', image: { url_high: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800' } }
    ],
    foods: [
      { id: 5, name: 'Handia', description: 'A traditional fermented rice beverage brewed with forest herbs.', image: { url_high: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?q=80&w=400' } }
    ],
    media_images: [
      { id: 7, url_high: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=2000', priority: 'hero' },
      { id: 8, url_high: 'https://images.unsplash.com/photo-1601614213961-c8c3682de963?q=80&w=2000', priority: 'gallery', caption: 'Santhal Culture' }
    ]
  },
  'toda': {
    id: 5,
    slug: 'toda',
    name: 'Toda',
    region: 'South (Nilgiris)',
    tags: 'Pastoral, Sacred-Dairy, Munds',
    short_description: 'An ancient pastoral community of the high Nilgiris, living in iconic barrel-vaulted "Munds".',
    long_description: 'The Toda people live in hamlets called "Munds," consisting of unique thatched houses constructed in the shape of half-barrels. Their religion features the sacred buffalo; rituals are performed for all dairy activities in "Holy Dairies." They are world-renowned for Pukhoor embroidery, characterized by black-and-red geometric patterns on white cotton.',
    environment_config: getBaseConfig('#0F172A', '#1E293B', '#F43F5E', '#F1F5F9', '#94A3B8'),
    hero_image: { url_high: 'https://images.unsplash.com/photo-1596720426673-e4e14290f0cc?q=80&w=2000' },
    timeline_events: [
      { id: 15, period_label: '1117', title: 'Hoysala Inscription', description: 'Historical mention of the Toda as protectors of the "Blue Mountains".', regions: ['south'] },
      { id: 16, period_label: '1822', title: 'European Discovery', description: 'British explorers document the unique barrel-vaulted Toda architecture.', regions: ['south'] },
      { id: 17, period_label: '2005', title: 'Embroidery GI Status', description: 'Traditional Toda embroidery receives international protection for its unique geometric art.', regions: ['south'] }
    ],
    rulers: [
      { id: 14, name: 'Elder Onn', reign_period: 'Ancestral', description: 'The first patriarch who set the laws of the sacred dairy.', image: { url_high: 'https://images.unsplash.com/photo-1596720426673-e4e14290f0cc?q=80&w=800' } },
      { id: 15, name: 'Mund Keeper', reign_period: 'Hereditary', description: 'The guardian of the sacred temple and the holy buffalo herd.', image: { url_high: 'https://images.unsplash.com/photo-1588663803130-1557342797e9?q=80&w=800' } }
    ],
    foods: [
      { id: 6, name: 'Sacred Buffalo Milk', description: 'Consumed in various forms: butter, buttermilk, and yogurt, central to daily ritual life.', image: { url_high: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=400' } }
    ],
    media_images: [
      { id: 9, url_high: 'https://images.unsplash.com/photo-1596720426673-e4e14290f0cc?q=80&w=2000', priority: 'hero' },
      { id: 10, url_high: 'https://images.unsplash.com/photo-1533230676451-b0db42337dc0?q=80&w=2000', priority: 'gallery', caption: 'Toda Mund' }
    ]
  }
};
