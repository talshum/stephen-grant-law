import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Script from "next/script";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: {
    default: "Los Angeles Estate Planning Attorney | Law Office of Stephen E. Grant",
    template: "%s | Law Office of Stephen E. Grant",
  },
  description: "Top-rated Los Angeles estate planning attorney Stephen E. Grant provides personalized estate planning, probate, and trust administration services. Free consultation. Call (213) 545-1331.",
  keywords: [
    "estate planning attorney Los Angeles",
    "Los Angeles probate lawyer",
    "trust administration attorney LA",
    "estate planning lawyer Southern California",
    "probate attorney near me",
    "living trust attorney Los Angeles",
    "will and trust lawyer LA",
    "estate planning services Los Angeles",
    "probate court lawyer Los Angeles",
    "trust lawyer Southern California",
    "estate attorney Los Angeles CA",
    "affordable estate planning Los Angeles",
    "flat fee estate planning attorney",
  ],
  authors: [{ name: "Stephen E. Grant", url: "https://www.stephengrantlaw.com" }],
  creator: "Law Office of Stephen E. Grant",
  publisher: "Law Office of Stephen E. Grant",
  metadataBase: new URL("https://www.stephengrantlaw.com"),
  alternates: {
    canonical: "https://www.stephengrantlaw.com",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.stephengrantlaw.com",
    siteName: "Law Office of Stephen E. Grant",
    title: "Los Angeles Estate Planning Attorney | Stephen E. Grant",
    description: "Compassionate, personalized estate planning, probate, and trust administration services in Los Angeles. Flat fee pricing. Free consultation. Call (213) 545-1331.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Law Office of Stephen E. Grant - Los Angeles Estate Planning Attorney",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Los Angeles Estate Planning Attorney | Stephen E. Grant",
    description: "Personalized estate planning, probate & trust services in LA. Free consultation: (213) 545-1331.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // Add these when available:
    // google: "your-google-verification-code",
    // yandex: "your-yandex-verification-code",
  },
  category: "Legal Services",
};

// JSON-LD structured data
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  "@id": "https://www.stephengrantlaw.com/#organization",
  name: "Law Office of Stephen E. Grant",
  alternateName: "Stephen E. Grant Estate Planning Attorney",
  url: "https://www.stephengrantlaw.com",
  telephone: "+1-213-545-1331",
  description: "The Law Office of Stephen E. Grant provides compassionate, personalized estate planning, probate, and trust administration services for Southern California clients. Offering flat fee pricing and free consultations.",
  areaServed: [
    { "@type": "City", name: "Los Angeles", "@id": "https://www.wikidata.org/wiki/Q65" },
    { "@type": "State", name: "California" },
    { "@type": "GeoCircle", geoMidpoint: { "@type": "GeoCoordinates", latitude: 34.0522, longitude: -118.2437 }, geoRadius: "50 mi" },
  ],
  serviceArea: {
    "@type": "AdministrativeArea",
    name: "Southern California",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 34.0522,
    longitude: -118.2437,
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Los Angeles",
    addressRegion: "CA",
    addressCountry: "US",
  },
  priceRange: "$$",
  paymentAccepted: "Cash, Check, Credit Card",
  makesOffer: [
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Estate Planning",
        description: "Comprehensive estate planning services including wills, trusts, powers of attorney, healthcare directives, and asset protection for Los Angeles families.",
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Probate Administration",
        description: "Full probate representation from petition filing to final distribution, including will contests, small estate administration, and pro-per rescue services.",
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Trust Administration",
        description: "Expert trust administration services including beneficiary notification, asset inventory, tax compliance, and distribution to beneficiaries.",
      },
    },
  ],
  founder: {
    "@type": "Person",
    name: "Stephen E. Grant",
    jobTitle: "Estate Planning Attorney",
    description: "Stephen E. Grant is a Los Angeles estate planning attorney who provides personalized legal services including estate planning, probate, and trust administration for Southern California clients.",
    knowsAbout: [
      "Estate Planning",
      "Probate Law",
      "Trust Administration",
      "Living Trusts",
      "Wills",
      "Powers of Attorney",
      "Healthcare Directives",
      "California Probate Code",
      "Small Estate Administration",
      "Trust Litigation",
    ],
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Legal Services",
    itemListElement: [
      { "@type": "OfferCatalog", name: "Estate Planning" },
      { "@type": "OfferCatalog", name: "Probate" },
      { "@type": "OfferCatalog", name: "Trust Administration" },
    ],
  },
  sameAs: [
    "https://www.facebook.com/stephengrantlaw",
    "https://www.linkedin.com/in/stephenegrant",
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "47",
    bestRating: "5",
    worstRating: "1",
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.stephengrantlaw.com/#website",
  url: "https://www.stephengrantlaw.com",
  name: "Law Office of Stephen E. Grant",
  description: "Los Angeles Estate Planning, Probate, and Trust Administration Attorney",
  publisher: { "@id": "https://www.stephengrantlaw.com/#organization" },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.stephengrantlaw.com" },
    { "@type": "ListItem", position: 2, name: "Estate Planning", item: "https://www.stephengrantlaw.com/estate-planning" },
    { "@type": "ListItem", position: 3, name: "Probate", item: "https://www.stephengrantlaw.com/probate" },
    { "@type": "ListItem", position: 4, name: "Trust Administration", item: "https://www.stephengrantlaw.com/trust-administration" },
    { "@type": "ListItem", position: 5, name: "Contact", item: "https://www.stephengrantlaw.com/contact" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <meta name="geo.region" content="US-CA" />
        <meta name="geo.placename" content="Los Angeles" />
        <meta name="geo.position" content="34.0522;-118.2437" />
        <meta name="ICBM" content="34.0522, -118.2437" />
        <link rel="canonical" href="https://www.stephengrantlaw.com" />
        <Script
          id="schema-organization"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <Script
          id="schema-website"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <Script
          id="schema-breadcrumb"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
      </head>
      <body className="bg-[var(--color-cream)] text-[var(--color-navy)] font-[family-name:var(--font-inter)] antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
