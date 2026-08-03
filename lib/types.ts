export interface NavLink {
  label: string;
  href: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  highlights: string[];
  icon: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  experience: number;
  image: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  rating: number;
  text: string;
  date: string;
  avatar: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Stat {
  value: number;
  label: string;
  suffix?: string;
}

export interface BeforeAfterCase {
  id: string;
  title: string;
  description: string;
  beforeImage: string;
  afterImage: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  tall?: boolean;
}

export interface ContactInfo {
  address: string;
  phone: string;
  email: string;
  hours: string;
  mapUrl: string;
}

export interface SiteConfig {
  name: string;
  description: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  postalCode: string;
  founded: number;
  social: {
    instagram: string;
    facebook: string;
    whatsapp: string;
  };
}

export interface BookingFormData {
  name: string;
  phone: string;
  service: string;
  date: string;
  message?: string;
  consent: boolean;
}