export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'coffee' | 'cold' | 'desserts';
  tag?: string;
}

export interface FeatureCard {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  name: string;
  profession: string;
  rating: number;
  review: string;
  image: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  image: string;
}

export interface SpecialOffer {
  id: string;
  title: string;
  badge: string;
  description: string;
  discount: string;
  code: string;
}

export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
}
