import type {
  NavLink,
  Service,
  TeamMember,
  Testimonial,
  FaqItem,
  Stat,
  BeforeAfterCase,
  GalleryImage,
  SiteConfig,
} from "./types";
import {
  clinics,
  defaultClinic,
  type ClinicId,
} from "./clinics-config";

const activeClinic = clinics[defaultClinic];

export const siteConfig: SiteConfig = {
  name: activeClinic.name,
  description: activeClinic.description,
  tagline: activeClinic.tagline,
  phone: activeClinic.phone,
  email: activeClinic.email,
  address: activeClinic.address,
  postalCode: activeClinic.postalCode,
  founded: activeClinic.founded,
  social: activeClinic.social,
};

export { activeClinic, clinics, defaultClinic };
export type { ClinicId };

export const navLinks: NavLink[] = [
  { label: "nav.about", href: "#about" },
  { label: "nav.services", href: "#services" },
  { label: "nav.team", href: "#team" },
  { label: "nav.results", href: "#results" },
  { label: "nav.testimonials", href: "#testimonials" },
  { label: "nav.gallery", href: "#gallery" },
  { label: "nav.faq", href: "#faq" },
  { label: "nav.contact", href: "#contact" },
];

export const services: Service[] = [
  {
    id: "therapy",
    title: "services.therapy.title",
    description: "services.therapy.description",
    highlights: [
      "services.therapy.highlights.0",
      "services.therapy.highlights.1",
      "services.therapy.highlights.2",
      "services.therapy.highlights.3",
    ],
    icon: "Stethoscope",
  },
  {
    id: "implants",
    title: "services.implants.title",
    description: "services.implants.description",
    highlights: [
      "services.implants.highlights.0",
      "services.implants.highlights.1",
      "services.implants.highlights.2",
      "services.implants.highlights.3",
    ],
    icon: "Cross",
  },
  {
    id: "prosthetics",
    title: "services.prosthetics.title",
    description: "services.prosthetics.description",
    highlights: [
      "services.prosthetics.highlights.0",
      "services.prosthetics.highlights.1",
      "services.prosthetics.highlights.2",
      "services.prosthetics.highlights.3",
    ],
    icon: "Smile",
  },
  {
    id: "orthodontics",
    title: "services.orthodontics.title",
    description: "services.orthodontics.description",
    highlights: [
      "services.orthodontics.highlights.0",
      "services.orthodontics.highlights.1",
      "services.orthodontics.highlights.2",
      "services.orthodontics.highlights.3",
    ],
    icon: "AlignLeft",
  },
  {
    id: "hygiene",
    title: "services.hygiene.title",
    description: "services.hygiene.description",
    highlights: [
      "services.hygiene.highlights.0",
      "services.hygiene.highlights.1",
      "services.hygiene.highlights.2",
      "services.hygiene.highlights.3",
    ],
    icon: "Sparkles",
  },
  {
    id: "children",
    title: "services.children.title",
    description: "services.children.description",
    highlights: [
      "services.children.highlights.0",
      "services.children.highlights.1",
      "services.children.highlights.2",
      "services.children.highlights.3",
    ],
    icon: "Baby",
  },
];

export const team: TeamMember[] = [
  {
    name: "Dr. Marie Dupont",
    role: "Chef Dentiste",
    bio: "Avec plus de 15 ans d'experience, le Dr. Dupont se specialise en dentisterie esthetique et implants dentaires.",
    experience: 15,
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=500&fit=crop&crop=face",
  },
  {
    name: "Dr. Pierre Martin",
    role: "Orthodontiste",
    bio: "Expert en solutions orthodontiques modernes incluant aligneurs transparents et bagues linguales.",
    experience: 12,
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=500&fit=crop&crop=face",
  },
  {
    name: "Dr. Sophie Bernard",
    role: "Dentiste Pediatrique",
    bio: "Passee pour la sante dentaire des enfants avec une approche delicate qui rend les visites amusantes.",
    experience: 8,
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=500&fit=crop&crop=face",
  },
  {
    name: "Dr. Thomas Leroy",
    role: "Chirurgien Buccal",
    bio: "Specialiste en chirurgie dentaire, implants et extraction de dents de sagesse avec un minimum de gêne.",
    experience: 10,
    image:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=500&fit=crop&crop=face",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Marie L.",
    role: "Patiente depuis 2020",
    rating: 5,
    text: "J'avais peur des dentistes jusqu'a ce que je vienne ici. L'equipe m'a mise tellement a l'aise. Maintenant j'attends mes examens avec impatience !",
    date: "2024-01-15",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
  },
  {
    id: 2,
    name: "Jean-Pierre D.",
    role: "Patient implant",
    rating: 5,
    text: "La meilleure experience d'implant dentaire que j'aurais pu souhaiter. Professionnel, propre et les resultats sont incroyables. Mes nouvelles dents ont l'air entierement naturelles.",
    date: "2024-02-20",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
  },
  {
    id: 3,
    name: "Sophie V.",
    role: "Patiente orthodontie",
    rating: 5,
    text: "J'ai obtenu mes aligneurs transparents ici et le processus etait impeccable. Le Dr. Martin a tout explique clairement et les resultats ont depasse mes attentes.",
    date: "2024-03-10",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
  },
  {
    id: 4,
    name: "Pierre M.",
    role: "Patient regulier",
    rating: 5,
    text: "Toute ma famille vient ici. Ils sont excellents avec les enfants et les adultes. La clinique est moderne, propre et le personnel est incroyablement sympathique.",
    date: "2024-04-05",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
  },
  {
    id: 5,
    name: "Claire S.",
    role: "Patiente blanchiment",
    rating: 5,
    text: "Le service de nettoyage et blanchiment professionnel etait exceptionnel. Mes dents n'ont jamais ete aussi belles depuis des annees. Je recommande vivement !",
    date: "2024-05-12",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face",
  },
];

export const faqItems: FaqItem[] = [
  {
    question: "A quelle frequence dois-je consulter le dentiste ?",
    answer:
      "Nous recommandons de consulter le dentiste tous les 6 mois pour un examen regulier et un nettoyage professionnel. Cependant, si vous avez des problemes dentaires specifiques, votre dentiste peut recommander des visites plus frequentes.",
  },
  {
    question: "Le traitement dentaire fait-il mal ?",
    answer:
      "La dentisterie moderne a fait des progres considerables en gestion de la douleur. Nous utilisons l'anesthesie locale et des options de sedation pour assurer votre confort pendant toute intervention. La plupart des patients signalent une gêne minimale ou nulle.",
  },
  {
    question: "Combien de temps durent les implants dentaires ?",
    answer:
      "Avec des soins adequats et des examens reguliers, les implants dentaires peuvent durer toute une vie. Ils sont fabriques en titane biocompatible qui s'incorpore a votre os maxillaire, offrant une base permanente pour les dents de remplacement.",
  },
  {
    question: "Quels modes de paiement acceptez-vous ?",
    answer:
      "Nous acceptons les especes, cartes de credit et virements bancaires. Nous offrons egalement des plans de paiement et pouvons vous aider a naviguer les couvertures d'assurance pour les interventions dentaires.",
  },
  {
    question: "Offrez-vous des services dentaires d'urgence ?",
    answer:
      "Oui, nous fournissons des soins dentaires d'urgence pendant les heures d'ouverture de la clinique. Si vous avez une urgence dentaire en dehors des heures, appelez notre ligne d'urgence pour des conseils.",
  },
  {
    question: "A quel age mon enfant doit-il sa premiere visite chez le dentiste ?",
    answer:
      "Nous recommandons d'ammener votre enfant pour sa premiere visite dentaire vers son premier annee ou dans les 6 mois suivant l'apparition de sa premiere dent. Les visites precoces aident a etablir de bonnes habitudes bucco-dentaires.",
  },
];

export const stats: Stat[] = [
  { value: 15000, label: "stats.patients", suffix: "+" },
  { value: 10, label: "stats.years", suffix: "+" },
  { value: 5000, label: "stats.procedures", suffix: "+" },
  { value: 98, label: "stats.satisfaction", suffix: "%" },
];

export const beforeAfterCases: BeforeAfterCase[] = [
  {
    id: "whitening",
    title: "Blanchiment Dentaire",
    description:
      "Traitement de blanchiment professionnel pour un sourire plus eclatant et plus confiant.",
    beforeImage:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&h=400&fit=crop",
    afterImage:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&h=400&fit=crop&brightness=1.2",
  },
  {
    id: "braces",
    title: "Traitement Orthodontique",
    description:
      "Alignement des dents pour une occlusion parfaite et un beau sourire.",
    beforeImage:
      "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=600&h=400&fit=crop",
    afterImage:
      "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=600&h=400&fit=crop&brightness=1.1",
  },
  {
    id: "veneers",
    title: "Facettes en Porcelaine",
    description:
      "Transformer les sourires avec des facettes en porcelaine sur mesure pour un look naturel et sans defaut.",
    beforeImage:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&h=400&fit=crop",
    afterImage:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&h=400&fit=crop&brightness=1.15",
  },
];

export const galleryImages: GalleryImage[] = [
  {
    id: "1",
    src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&h=800&fit=crop",
    alt: "Interieur moderne de la clinique dentaire",
    tall: true,
  },
  {
    id: "2",
    src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&h=400&fit=crop",
    alt: "Equipement dentaire",
  },
  {
    id: "3",
    src: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&h=400&fit=crop",
    alt: "Salle de traitement patient",
  },
  {
    id: "4",
    src: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=600&h=400&fit=crop",
    alt: "Consultation dentaire",
  },
  {
    id: "5",
    src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&h=800&fit=crop",
    alt: "Accueil de la reception",
    tall: true,
  },
  {
    id: "6",
    src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&h=400&fit=crop",
    alt: "Salle de sterilisation",
  },
];

export const advantages = [
  {
    key: "sterilization",
    icon: "Shield",
  },
  {
    key: "award",
    icon: "Award",
  },
  {
    key: "hours",
    icon: "Clock",
  },
  {
    key: "gentle",
    icon: "Heart",
  },
  {
    key: "equipment",
    icon: "Stethoscope",
  },
  {
    key: "team",
    icon: "Users",
  },
  {
    key: "results",
    icon: "Smile",
  },
];