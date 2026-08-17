export type SetupCategory = 'All' | 'Café' | 'Airport' | 'Hotel' | 'Train' | 'Co-working' | 'Remote Desk' | 'Outdoor';

export interface SetupItem {
  id: string;
  title: string;
  tag: string;
  category: SetupCategory;
  imageUrl: string;
  author: string;
  authorHandle: string;
  authorAvatar: string;
  location: string;
  country: string;
  likes: number;
  hasLiked?: boolean;
  date?: string;
  deviceSpec?: string;
  story?: string;
  gearList?: string[];
  isHeroBento?: boolean;
}

export interface MapPin {
  id: string;
  city: string;
  country: string;
  x: number; // percentage 0-100 on map
  y: number; // percentage 0-100 on map
  author: string;
  authorHandle: string;
  authorAvatar: string;
  setupTitle: string;
  thumbnailUrl: string;
  likes: number;
}

export interface ProductItem {
  id: string;
  name: string;
  subtitle: string;
  price: string;
  originalPrice?: string;
  rating: number;
  reviewsCount: number;
  badge?: string;
  imageUrl: string;
  features: string[];
}
