export interface Program {
  id: string;
  name: string;
  category: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Elite' | 'All Levels';
  description: string;
  image: string;
  features: string[];
  calories: string;
}

export interface Trainer {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
  bio: string;
  image: string;
  socialLinks: {
    instagram?: string;
    twitter?: string;
    linkedin?: string;
  };
}

export interface StatItem {
  id: string;
  value: number;
  label: string;
  suffix: string;
  description: string;
}

export interface Membership {
  id: string;
  name: string;
  price: string;
  description: string;
  period: string;
  features: string[];
  highlight: boolean;
  badge?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  image: string;
  transformation?: {
    before: string;
    after: string;
    stat: string;
  };
  isGoogleReview?: boolean;
  date?: string;
  localGuide?: boolean;
  reviewCount?: number;
  photoCount?: number;
  likes?: number;
  ownerReply?: {
    author: string;
    date: string;
    content: string;
  };
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  size: 'standard' | 'wide' | 'tall' | 'large';
}

export interface BookingRequest {
  id: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  programId: string;
  trainerId: string;
  timeSlot: string;
  date: string;
  status: 'pending' | 'confirmed';
}
