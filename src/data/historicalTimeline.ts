export interface TimelineState {
  year: number;
  label: string;
  explanation: string;
  activeRegions: string[];
}

export const historicalTimeline: TimelineState[] = [
  {
    year: -1000,
    label: 'Ancient Antiquity',
    explanation: 'Early nomadic migrations settle in the Nilgiris and Central Highlands.',
    activeRegions: ['south', 'central']
  },
  {
    year: -500,
    label: 'Vedic Era Transitions',
    explanation: 'Tribal confederacies establish early forest territories in Central India.',
    activeRegions: ['central', 'east']
  },
  {
    year: 100,
    label: 'Early Kingdoms',
    explanation: 'Toda Munds and Gond forest kingdoms begin to formalize social structures.',
    activeRegions: ['south', 'central']
  },
  {
    year: 800,
    label: 'Medieval Expansion',
    explanation: 'Dogra ancestors consolidate power in the Himalayan foothills.',
    activeRegions: ['north', 'south', 'central']
  },
  {
    year: 1200,
    label: 'Kingdom of Chanda',
    explanation: 'The Gonds establish the first major kingdom with sophisticated irrigation.',
    activeRegions: ['central', 'east']
  },
  {
    year: 1500,
    label: 'Imperial Gondwana',
    explanation: 'Gond dynasty reaches its peak with 52 forts across Central India.',
    activeRegions: ['central', 'west', 'east']
  },
  {
    year: 1576,
    label: 'Battle of Haldighati',
    explanation: 'Bhil archers play a critical role in the defense of Mewar.',
    activeRegions: ['west', 'north']
  },
  {
    year: 1846,
    label: 'Dogra Dynasty Foundation',
    explanation: 'Maharaja Gulab Singh unites Jammu, Kashmir, and Ladakh.',
    activeRegions: ['north', 'west', 'east', 'south', 'central']
  },
  {
    year: 1855,
    label: 'The Santhal Hul',
    explanation: 'A massive rebellion against colonial exploitation in the East.',
    activeRegions: ['east', 'central']
  },
  {
    year: 1913,
    label: 'Mangarh Stand',
    explanation: 'Bhil struggle for rights reaches a tragic peak in the Aravallis.',
    activeRegions: ['west', 'north', 'east', 'south', 'central']
  },
  {
    year: 1947,
    label: 'Modern Integration',
    explanation: 'Tribal states transition into the modern Indian Republic.',
    activeRegions: ['north', 'south', 'east', 'west', 'central']
  }
];
