import { Sanctuary, Room, Experience, DiningVenue, Article, GalleryItem } from '../types';

export const SANCTUARIES: Sanctuary[] = [
  {
    id: 'kyoto',
    name: 'Aurora Kyoto',
    subtitle: 'Bamboo Grove & Zen Silence',
    location: 'Arashiyama, Kyoto, Japan',
    tagline: 'A timber sanctuary suspended in the mist of ancient bamboo.',
    coordinates: '35.0116° N, 135.6777° E',
    elevation: '110m',
    temperature: '22°C Clear',
    heroImage: '/assets/hero_kyoto_bamboo_1785178174285.jpg',
    description: 'Designed in collaboration with traditional Sukiya master carpenters, Aurora Kyoto spans 32 secluded acres of ancient private forest in Kyoto’s northern hills.',
    highlights: ['Natural Hot Spring Onsen', 'Private Bamboo Walkway', '100-Year Cedar Pavilion', 'Zen Meditation Rock Garden']
  },
  {
    id: 'alps',
    name: 'Aurora Swiss Alps',
    subtitle: 'Alpine Glass & Heated Pools',
    location: 'Engadin Valley, Switzerland',
    tagline: 'Where glass architecture dissolves into towering snow peaks.',
    coordinates: '46.4908° N, 9.8355° E',
    elevation: '1,822m',
    temperature: '-3°C Alpine Sun',
    heroImage: '/assets/hero_swiss_alps_1785178187276.jpg',
    description: 'Perched high above the clouds in the pristine Engadin Valley, Aurora Swiss Alps presents glass timber chalets featuring thermal infinity pools misting into mountain air.',
    highlights: ['Outdoor Thermal Infinity Pool', 'Helicopter Glacier Access', 'Cryotherapy & Sauna Sanctuary', 'Sommelier Cellar Lounge']
  },
  {
    id: 'amalfi',
    name: 'Aurora Amalfi',
    subtitle: 'Cliffside Solitude & Mediterranean Azure',
    location: 'Ravello, Amalfi Coast, Italy',
    tagline: 'Suspended 350 meters above the Tyrrhenian Sea.',
    coordinates: '40.6491° N, 14.6115° E',
    elevation: '350m',
    temperature: '28°C Sea Breeze',
    heroImage: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1920&q=85',
    description: 'Carved into dramatic limestone cliffs surrounded by lemon terraces, Aurora Amalfi is an ethereal retreat where Roman stone arches meet contemporary minimalism.',
    highlights: ['Private Cliffside Plunge Pools', 'Yacht Charter Dock', 'Centuries-Old Lemon Groves', 'Submerged Wine Sanctuary']
  },
  {
    id: 'maldives',
    name: 'Aurora Baa Atoll',
    subtitle: 'Overwater Sanctuary & Coral Silence',
    location: 'Baa Atoll Biosphere, Maldives',
    tagline: 'Endless horizon ocean living in a UNESCO Biosphere Reserve.',
    coordinates: '5.1400° N, 73.0483° E',
    elevation: '1m',
    temperature: '30°C Warm Waters',
    heroImage: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1920&q=85',
    description: 'Comprising 40 glass-bottom overwater villas floating over vibrant turquoise reefs, Aurora Baa Atoll offers absolute quietude and stargazing over open ocean.',
    highlights: ['Underwater Observatory Bar', 'Manta Ray Private Dive', 'Floating Solar Architecture', '24/7 Dedicated Island Butler']
  }
];

export const ROOMS: Room[] = [
  {
    id: 'room-kyoto-1',
    sanctuaryId: 'kyoto',
    title: 'The Bamboo Garden Pavilion',
    category: 'Pavilion',
    sqft: 2100,
    capacity: '2 Adults',
    view: 'Private Forest & Moss Garden',
    pricePerNight: 2400,
    image: '/assets/hero_kyoto_bamboo_1785178174285.jpg',
    gallery: [
      '/assets/hero_kyoto_bamboo_1785178174285.jpg',
      'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=85'
    ],
    description: 'Crafted with hinoki cypress wood and hand-woven tatami, features an open-air natural thermal bath overlooking a private bamboo sanctuary.',
    amenities: ['Outdoor Hinoki Onsen', 'Private Zen Garden', '24-Hour Tea Master Service', 'Dyson Airblade & Diptyque Amenities', 'Private Dining Balcony'],
    featured: true
  },
  {
    id: 'room-alps-1',
    sanctuaryId: 'alps',
    title: 'Glacier Horizon Chalet Suite',
    category: 'Penthouse',
    sqft: 3400,
    capacity: '4 Guests',
    view: 'Panoramic Engadin Snow Peaks',
    pricePerNight: 4800,
    image: '/assets/hero_swiss_alps_1785178187276.jpg',
    gallery: [
      '/assets/hero_swiss_alps_1785178187276.jpg',
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=85'
    ],
    description: 'Two-story glass penthouse with heated private outdoor pool, open wood-burning stone fireplace, and private ski-in/ski-out elevator.',
    amenities: ['Heated Infinity Pool', 'Open Wood Fireplace', 'Private Sauna & Cryo Lounge', 'Personal Ski Butler', 'B&O Audio Surround'],
    featured: true
  },
  {
    id: 'room-amalfi-1',
    sanctuaryId: 'amalfi',
    title: 'Cliffside Villa Ravello',
    category: 'Villa',
    sqft: 2800,
    capacity: '2 Guests',
    view: 'Tyrrhenian Ocean & Cliff Coastline',
    pricePerNight: 3600,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=85'
    ],
    description: 'Perched on the edge of the limestone bluff with an infinity edge pool floating over the sea, private lemon orchard garden, and marble bathroom.',
    amenities: ['Cliffside Plunge Pool', 'Riva Yacht Access', 'Private Lemon Terrace', 'Custom Cashmere Bedding'],
    featured: true
  },
  {
    id: 'room-maldives-1',
    sanctuaryId: 'maldives',
    title: 'Royal Solar Overwater Villa',
    category: 'Overwater',
    sqft: 4200,
    capacity: '4 Guests',
    view: 'Unobstructed Turquoise Lagoon',
    pricePerNight: 5500,
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=85'
    ],
    description: 'An architectural masterpiece extending 100 meters into the lagoon, glass floor ocean viewing lounge, freshwater infinity pool, and private catamaran dock.',
    amenities: ['Glass Ocean Floor', 'Private Catamaran', '24h Island Butler', 'Stargazing Telescope Deck'],
    featured: true
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: 'exp-1',
    sanctuaryId: 'kyoto',
    title: 'Dawn Zen & Forest Sound Bath',
    category: 'Wellness & Onsen',
    duration: '2.5 Hours',
    groupSize: 'Private (1-2 guests)',
    image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=85',
    description: 'Guided by a 15th-generation Zen monk, begin with dawn meditation in a restricted bamboo temple, followed by acoustic singing bowl therapy in cedar woods.',
    highlights: ['Private Monk Guidance', 'Handcrafted Matcha Ritual', 'Cedar Spa Oils Session']
  },
  {
    id: 'exp-2',
    sanctuaryId: 'alps',
    title: 'Helicopter Glacier Heli-Ski & Champagne',
    category: 'Aviation & Sea',
    duration: 'Full Day',
    groupSize: 'Up to 4 guests',
    image: '/assets/hero_swiss_alps_1785178187276.jpg',
    description: 'Private Airbus H130 departure from Aurora’s helipad to virgin powder glaciers of Monte Rosa, accompanied by Olympic ski guides and a caviar snow bar.',
    highlights: ['Private Airbus H130 Helicopter', 'Certified Olympic Alpine Guide', 'Summit Glacier Caviar & Krug']
  },
  {
    id: 'exp-3',
    sanctuaryId: 'amalfi',
    title: 'Riva Yacht Charter & Secret Cove Dining',
    category: 'Aviation & Sea',
    duration: '6 Hours',
    groupSize: 'Up to 6 guests',
    image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=85',
    description: 'Cruise the Amalfi coastline aboard a handcrafted mahogany Riva yacht to secluded sea caves accessible only by water, where Chef Marco prepares fresh sea urchin crudo.',
    highlights: ['Vintage Riva Yacht', 'Private Cove Seafood Barbecue', 'Submerged Marine Snorkeling']
  },
  {
    id: 'exp-4',
    sanctuaryId: 'maldives',
    title: 'Baa Atoll Night Bio-Luminescence Swim',
    category: 'Wellness & Onsen',
    duration: '2 Hours',
    groupSize: 'Private Pair',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=85',
    description: 'Immerse in glowing electric blue waters guided by marine biologists as millions of phytoplankton light up around your private wooden vessel.',
    highlights: ['Bio-luminescent Lagoon Night Access', 'Marine Biologist Escort', 'Underwater Photography']
  }
];

export const DINING_VENUES: DiningVenue[] = [
  {
    id: 'dining-1',
    sanctuaryId: 'kyoto',
    name: 'AURA by Chef Kenjiro',
    type: '3-Michelin Star Kaiseki',
    chef: 'Kenjiro Takahashi',
    accolades: '3 Michelin Stars, Asia’s 50 Best #3',
    image: '/assets/dining_aura_michelin_1785178231970.jpg',
    description: 'An intimate 10-seat counter crafted from a single 400-year-old Hinoki tree. Offering a 14-course seasonal Kaiseki journey inspired by Kyoto’s micro-seasons.',
    signatureDishes: [
      { name: 'Omi Wagyu over Birch Charcoal', description: 'A5 beef aged for 45 days, smoked with local white birch bark.', price: 'Included in Tasting' },
      { name: 'Matsutake Dashi & Sea Bream', description: 'Wild mountain mushrooms brewed in 10-year aged kombu broth.', price: 'Included in Tasting' }
    ],
    hours: '18:00 - 22:30 | Reservations Required 30 Days Prior'
  },
  {
    id: 'dining-2',
    sanctuaryId: 'alps',
    name: 'Solstice Alpine Lounge',
    type: 'Modern Wood-Fired & Wine Cellar',
    chef: 'Elena Von Berg',
    accolades: '2 Michelin Stars',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85',
    description: 'Suspended glass restaurant overlooking snow valleys, specializing in dry-aged Alpine meats, truffle fondues, and rare 1982 Vintage Bordeaux wines.',
    signatureDishes: [
      { name: 'Black Truffle Alpine Fondue', description: 'Aged Gruyère & Vacherin infused with Winter Perigord truffle.', price: '€140' }
    ],
    hours: '12:00 - 23:00'
  }
];

export const ARTICLES: Article[] = [
  {
    id: 'article-1',
    title: 'The Architecture of Silence: Designing Aman-Level Serenity',
    subtitle: 'How Kengo Kuma and minimalist masters redefine luxury hospitality.',
    author: 'Elena Vance, Architectural Digest',
    date: 'July 14, 2026',
    readTime: '6 min read',
    category: 'Design & Architecture',
    image: '/assets/hero_kyoto_bamboo_1785178174285.jpg',
    excerpt: 'True luxury is no longer defined by gilded chandeliers, but by acoustic isolation, natural light, and space to hear your own breath.',
    content: [
      'When entering an Aurora sanctuary, the first thing one notices is not what is present, but what has been intentionally removed. Noise, clutter, unnecessary ornamentation—all have dissolved.',
      'In Kyoto, cedar columns align precisely with the seasonal path of the sun. In the Swiss Alps, triple-paned acoustic glass isolates guests in total stillness while remaining visually bathed in snow peak vistas.',
      'Architecture here is an invisible frame for nature.'
    ]
  },
  {
    id: 'article-2',
    title: 'Thermal Healing: The Science of High-Altitude Cryo & Onsens',
    subtitle: 'Combining ancient Japanese bathing rituals with modern longevity bio-hacking.',
    author: 'Dr. Hiroshi Sato',
    date: 'June 28, 2026',
    readTime: '8 min read',
    category: 'Wellness & Longevity',
    image: '/assets/hero_swiss_alps_1785178187276.jpg',
    excerpt: 'How alternating between 42°C mineral volcanic springs and sub-zero alpine air triggers cellular autophagy and deep nervous system recovery.',
    content: [
      'The human body evolved to adapt to acute thermal contrast. At Aurora Swiss Alps, our wellness protocol alternates thermal infinity pools with sub-zero cryotherapy chambers.',
      'The result is a profound reduction in cortisol and deep REM sleep activation.'
    ]
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Kyoto Bamboo Twilight',
    sanctuaryId: 'kyoto',
    category: 'Architecture',
    image: '/assets/hero_kyoto_bamboo_1785178174285.jpg',
    caption: 'Water mirror basin illuminated by twilight candles.'
  },
  {
    id: 'gal-2',
    title: 'Swiss Alpine Heated Pool',
    sanctuaryId: 'alps',
    category: 'Wellness',
    image: '/assets/hero_swiss_alps_1785178187276.jpg',
    caption: 'Steam rising off heated infinity pool into snow-capped peaks.'
  },
  {
    id: 'gal-3',
    title: 'Michelin Counter at Aura',
    sanctuaryId: 'kyoto',
    category: 'Gastronomy',
    image: '/assets/dining_aura_michelin_1785178231970.jpg',
    caption: 'Single hinoki tree trunk Kaiseki counter.'
  },
  {
    id: 'gal-4',
    title: 'Amalfi Sunset Terrace',
    sanctuaryId: 'amalfi',
    category: 'Landscapes',
    image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=85',
    caption: 'Mediterranean sea line stretching to the horizon.'
  },
  {
    id: 'gal-5',
    title: 'Overwater Lagoon Deck',
    sanctuaryId: 'maldives',
    category: 'Interiors',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=85',
    caption: 'Pure ocean views from master bedroom.'
  }
];

export const PRESS_QUOTES = [
  {
    quote: "Aurora doesn’t build hotels; they create physical manifestations of tranquil bliss. It sets a new benchmark for global luxury.",
    publication: "ARCHITECTURAL DIGEST",
    author: "Global Design Review 2026"
  },
  {
    quote: "A rare triumph where minimalist restraint meets hyper-personalized 24-hour butler service. Extraordinary.",
    publication: "VOGUE LIVING",
    author: "Travel & Leisure Gold List"
  },
  {
    quote: "The quietest rooms in hospitality. You step inside, and the stress of the modern world simply vanishes.",
    publication: "CONDÉ NAST TRAVELER",
    author: "Hot List Winner"
  }
];
