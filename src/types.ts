export type PageId = 
  | 'home'
  | 'rooms'
  | 'experiences'
  | 'dining'
  | 'gallery'
  | 'about'
  | 'journal'
  | 'booking'
  | 'contact';

export type SanctuaryId = 'kyoto' | 'alps' | 'amalfi' | 'maldives';

export interface Sanctuary {
  id: SanctuaryId;
  name: string;
  subtitle: string;
  location: string;
  tagline: string;
  coordinates: string;
  elevation: string;
  temperature: string;
  heroImage: string;
  description: string;
  highlights: string[];
}

export interface Room {
  id: string;
  sanctuaryId: SanctuaryId;
  title: string;
  category: 'Villa' | 'Pavilion' | 'Penthouse' | 'Overwater';
  sqft: number;
  capacity: string;
  view: string;
  pricePerNight: number;
  image: string;
  gallery: string[];
  description: string;
  amenities: string[];
  featured?: boolean;
}

export interface Experience {
  id: string;
  sanctuaryId: SanctuaryId;
  title: string;
  category: 'Wellness & Onsen' | 'Aviation & Sea' | 'Gastronomy' | 'Expedition';
  duration: string;
  groupSize: string;
  image: string;
  description: string;
  highlights: string[];
}

export interface DiningVenue {
  id: string;
  sanctuaryId: SanctuaryId;
  name: string;
  type: string;
  chef: string;
  accolades: string;
  image: string;
  description: string;
  signatureDishes: { name: string; description: string; price: string }[];
  hours: string;
}

export interface Article {
  id: string;
  title: string;
  subtitle: string;
  author: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  excerpt: string;
  content: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  sanctuaryId: SanctuaryId;
  category: 'Architecture' | 'Interiors' | 'Gastronomy' | 'Landscapes' | 'Wellness';
  image: string;
  caption: string;
}

export interface BookingState {
  sanctuaryId: SanctuaryId;
  roomId?: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  selectedAddons: string[];
}
