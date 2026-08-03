import type { Metadata } from "next";
import { DM_Serif_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import { siteConfig, activeClinic } from "@/lib/data";
import { LanguageProvider } from "@/lib/contexts/language-context";

const dmSerif = DM_Serif_Display({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  variable: "--font-dm-serif",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: `%s | ${siteConfig.name}`,
    default: siteConfig.name,
  },
  description: siteConfig.description,
  icons: {
    icon: "/favicon.svg",
  },
  keywords: [
    "clinique dentaire Le Mans",
    "dentiste Le Mans",
    "implants dentaires Le Mans",
    "blanchiment dentaire Le Mans",
    "orthodontie Le Mans",
    "soins dentaires Le Mans",
    "chirurgien-dentiste Le Mans",
    "urgence dentaire Le Mans",
    "detartrage Le Mans",
    "prothese dentaire Le Mans",
  ],
  authors: [{ name: siteConfig.name }],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://dentalclinic.com",
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: siteConfig.name,
    description: siteConfig.description,
    url: "https://" + siteConfig.name.toLowerCase().replace(/\s+/g, "") + ".fr",
    telephone: siteConfig.phone,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address,
      addressLocality: activeClinic.city,
      addressRegion: "Sarthe",
      addressCountry: "FR",
      postalCode: activeClinic.postalCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: activeClinic.latitude,
      longitude: activeClinic.longitude,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: String(activeClinic.jsonLd.ratingValue),
      reviewCount: String(activeClinic.jsonLd.reviewCount),
    },
    priceRange: "$$",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "19:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "09:00",
        closes: "13:00",
      },
    ],
  };

  return (
    <html lang="fr" className={`${dmSerif.variable} ${dmSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}