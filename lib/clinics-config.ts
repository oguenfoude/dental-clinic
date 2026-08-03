export type ClinicId =
  | "cabinet-blanche"
  | "clinique-mans-centre"
  | "dr-martin"
  | "orthodontie-moderne"
  | "cabinet-perle";

export interface ClinicConfig {
  id: ClinicId;
  name: string;
  slug: string;
  description: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
  latitude: number;
  longitude: number;
  founded: number;
  social: {
    instagram: string;
    facebook: string;
    whatsapp: string;
  };
  openingHours: {
    week: string;
    saturday: string;
    sunday: string;
  };
  jsonLd: {
    ratingValue: number;
    reviewCount: number;
  };
  team: {
    name: string;
    role: string;
    bio: string;
    experience: number;
    image: string;
  }[];
  services: string[];
  keywords: string[];
}

export const clinics: Record<ClinicId, ClinicConfig> = {
  "cabinet-blanche": {
    id: "cabinet-blanche",
    name: "Cabinet Dentaire Blanche",
    slug: "cabinet-dentaire-blanche",
    description:
      "Cabinet dentaire specialise en orthodontie a Le Mans. Soins de qualite avec un equipement moderne.",
    tagline: "Votre sourire, notre passion",
    phone: "+33 2 43 78 17 00",
    email: "contact@cabinet-blanche.fr",
    address: "3 Rue Molière, 72000 Le Mans",
    city: "Le Mans",
    postalCode: "72000",
    latitude: 47.996,
    longitude: 0.193,
    founded: 2015,
    social: {
      instagram: "https://instagram.com/cabinet.blanche",
      facebook: "https://facebook.com/cabinet.blanche",
      whatsapp: "https://wa.me/33243781700",
    },
    openingHours: {
      week: "Lun-Ven: 9h00 - 19h00",
      saturday: "Sam: 9h00 - 13h00",
      sunday: "Dim: Ferme",
    },
    jsonLd: { ratingValue: 5.0, reviewCount: 87 },
    team: [
      {
        name: "Dr. Helene Blanche",
        role: "Orthodontiste",
        bio: "Specialiste en orthodontie avec plus de 12 ans d'experience. Experte en aligneurs transparents et bagues linguales.",
        experience: 12,
        image:
          "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=500&fit=crop&crop=face",
      },
    ],
    services: [
      "Orthodontie adulte",
      "Aligneurs transparents",
      "Bagues linguales",
      "Orthopedie dento-faciale",
      "Bilan orthodontique",
    ],
    keywords: [
      "orthodontiste Le Mans",
      "aligneurs transparents Le Mans",
      "bagues dentaires Le Mans",
      "orthodontie Le Mans",
    ],
  },

  "clinique-mans-centre": {
    id: "clinique-mans-centre",
    name: "Clinique Dentaire Le Mans Centre",
    slug: "clinique-dentaire-mans-centre",
    description:
      "Clinique dentaire generaliste au centre de Le Mans. Soins complets pour toute la famille.",
    tagline: "La sante de vos dents, notre priorite",
    phone: "+33 2 43 24 60 00",
    email: "contact@clinique-mans-centre.fr",
    address: "67 Avenue Francois Mitterrand, 72000 Le Mans",
    city: "Le Mans",
    postalCode: "72000",
    latitude: 47.957,
    longitude: 0.198,
    founded: 2012,
    social: {
      instagram: "https://instagram.com/clinique.mans.centre",
      facebook: "https://facebook.com/clinique.mans.centre",
      whatsapp: "https://wa.me/33243246000",
    },
    openingHours: {
      week: "Lun-Ven: 8h30 - 19h00",
      saturday: "Sam: 9h00 - 12h30",
      sunday: "Dim: Ferme",
    },
    jsonLd: { ratingValue: 5.0, reviewCount: 124 },
    team: [
      {
        name: "Dr. Sophie Hinault",
        role: "Chirurgien-Dentiste",
        bio: "Generaliste experimentee, specialisee en soins conservateurs et esthetique dentaire.",
        experience: 15,
        image:
          "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=500&fit=crop&crop=face",
      },
      {
        name: "Dr. Marc Noizet",
        role: "Chirurgien-Dentiste",
        bio: "Expert en chirurgie orale et implants dentaires. Approche douce et sans douleur.",
        experience: 10,
        image:
          "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=500&fit=crop&crop=face",
      },
    ],
    services: [
      "Soins conservateurs",
      "Blanchiment dentaire",
      "Implants dentaires",
      "Couronnes et bridges",
      "Soins d'urgence",
      "Detartrage",
    ],
    keywords: [
      "dentiste Le Mans",
      "chirurgien-dentiste Le Mans",
      "soins dentaires Le Mans",
      "urgence dentaire Le Mans",
    ],
  },

  "dr-martin": {
    id: "dr-martin",
    name: "Dr. Martin & Associes",
    slug: "dr-martin-associes",
    description:
      "Cabinet dentaire moderne a Le Mans. Chirurgie orale, implants et soins esthetiques.",
    tagline: "L'excellence au service de votre sourire",
    phone: "+33 2 43 24 83 00",
    email: "cabinet@dr-martin-mans.fr",
    address: "10 Rue Belle Gabrielle, 72000 Le Mans",
    city: "Le Mans",
    postalCode: "72000",
    latitude: 47.962,
    longitude: 0.215,
    founded: 2018,
    social: {
      instagram: "https://instagram.com/dr.martin.mans",
      facebook: "https://facebook.com/dr.martin.mans",
      whatsapp: "https://wa.me/33243248300",
    },
    openingHours: {
      week: "Lun-Ven: 9h00 - 18h30",
      saturday: "Sam: Fermé",
      sunday: "Dim: Ferme",
    },
    jsonLd: { ratingValue: 5.0, reviewCount: 63 },
    team: [
      {
        name: "Dr. Jean-Luc Martin",
        role: "Chirurgien-Dentiste",
        bio: "Specialiste en chirurgie orale et implantologie. Diplome de l'Universite Paris Descartes.",
        experience: 18,
        image:
          "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=500&fit=crop&crop=face",
      },
    ],
    services: [
      "Chirurgie orale",
      "Implants dentaires",
      "Extraction dents de sagesse",
      "Soins esthetiques",
      "Protheses dentaires",
    ],
    keywords: [
      "chirurgien-dentiste Le Mans",
      "implants dentaires Le Mans",
      "chirurgie orale Le Mans",
      "dents de sagesse Le Mans",
    ],
  },

  "orthodontie-moderne": {
    id: "orthodontie-moderne",
    name: "Orthodontie Moderne",
    slug: "orthodontie-moderne-mans",
    description:
      "Cabinet d'orthodontie moderne au Mans. Solutions modernes pour tous les ages.",
    tagline: "Le sourire parfait, c'est possible",
    phone: "+33 2 43 72 56 00",
    email: "contact@orthodontie-moderne.fr",
    address: "11 Boulevard Winston Churchill, 72000 Le Mans",
    city: "Le Mans",
    postalCode: "72000",
    latitude: 47.951,
    longitude: 0.189,
    founded: 2016,
    social: {
      instagram: "https://instagram.com/orthodontie.moderne",
      facebook: "https://facebook.com/orthodontie.moderne",
      whatsapp: "https://wa.me/33243725600",
    },
    openingHours: {
      week: "Lun-Ven: 9h00 - 19h00",
      saturday: "Sam: 9h00 - 13h00",
      sunday: "Dim: Ferme",
    },
    jsonLd: { ratingValue: 4.7, reviewCount: 98 },
    team: [
      {
        name: "Dr. David Leroy",
        role: "Orthodontiste",
        bio: "Orthodontiste certifie, expert en traitement precoce et orthodontie invisible pour adultes.",
        experience: 10,
        image:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop&crop=face",
      },
      {
        name: "Dr. Amelie Girard",
        role: "Orthodontiste",
        bio: "Specialisee en orthodontie pediatrique et prevention. Approche bienveillante et pedagogique.",
        experience: 8,
        image:
          "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=500&fit=crop&crop=face",
      },
    ],
    services: [
      "Aligneurs transparents",
      "Orthodontie adulte",
      "Orthodontie enfant",
      "Appareils linguaux",
      "Bilan orthodontique gratuit",
    ],
    keywords: [
      "orthodontiste Le Mans",
      "aligneurs Le Mans",
      "bagues dentaires Le Mans",
      "orthodontie Le Mans",
    ],
  },

  "cabinet-perle": {
    id: "cabinet-perle",
    name: "Cabinet Dentaire de la Perle",
    slug: "cabinet-dentaire-perle",
    description:
      "Cabinet dentaire generaliste au Mans. Accueil chaleureux et soins de qualite pour toute la famille.",
    tagline: "Votre confiance, notre engagement",
    phone: "+33 2 43 21 08 00",
    email: "contact@cabinet-perle.fr",
    address: "11 Rue de la Perle, 72000 Le Mans",
    city: "Le Mans",
    postalCode: "72000",
    latitude: 47.953,
    longitude: 0.205,
    founded: 2010,
    social: {
      instagram: "https://instagram.com/cabinet.perle.mans",
      facebook: "https://facebook.com/cabinet.perle.mans",
      whatsapp: "https://wa.me/33243210800",
    },
    openingHours: {
      week: "Lun-Ven: 9h00 - 19h00",
      saturday: "Sam: 9h00 - 12h00",
      sunday: "Dim: Ferme",
    },
    jsonLd: { ratingValue: 4.4, reviewCount: 156 },
    team: [
      {
        name: "Dr. Mohamed Ben Abdallah",
        role: "Chirurgien-Dentiste",
        bio: "Generaliste passionne, specialise en endodontie et soins conservateurs. A disposition de nouveaux patients.",
        experience: 20,
        image:
          "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop&crop=face",
      },
    ],
    services: [
      "Soins conservateurs",
      "Endodontie",
      "Detartrage",
      "Protheses amovibles",
      "Soins d'urgence",
      "Bilan bucco-dentaire",
    ],
    keywords: [
      "dentiste Le Mans",
      "chirurgien-dentiste Le Mans",
      "soins dentaires Le Mans",
      "dentiste ouvert Le Mans",
    ],
  },
};

export const clinicList = Object.values(clinics);
export const defaultClinic: ClinicId = "cabinet-blanche";
