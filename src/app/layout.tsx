import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#FAF8F5",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://shyamfurniture.com"),
  title: {
    default: "Shyam Furniture & Traders | Premium Plywood, Doors & Laminates Since 1972",
    template: "%s | Shyam Furniture & Traders",
  },
  description:
    "Discover premium quality plywood, designer doors, elegant laminates, and professional hardware. Crafting excellence since 1972. Experience the finest materials handpicked for durability and beauty.",
  keywords: [
    "premium plywood",
    "designer doors",
    "laminates",
    "hardware",
    "furniture materials",
    "marine plywood",
    "BWR plywood",
    "flush doors",
    "decorative laminates",
    "Shyam Furniture",
  ],
  authors: [{ name: "Shyam Furniture & Traders" }],
  creator: "Shyam Furniture & Traders",
  publisher: "Shyam Furniture & Traders",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://shyamfurniture.com",
    siteName: "Shyam Furniture & Traders",
    title: "Shyam Furniture & Traders | Premium Plywood, Doors & Laminates",
    description:
      "Crafting excellence since 1972. Premium plywood, designer doors, elegant laminates, and professional hardware.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Shyam Furniture & Traders - Premium Wood Materials",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shyam Furniture & Traders | Premium Plywood, Doors & Laminates",
    description:
      "Crafting excellence since 1972. Premium plywood, designer doors, elegant laminates, and professional hardware.",
    images: ["/og-image.jpg"],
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
  alternates: {
    canonical: "https://shyamfurniture.com",
  },
};

// JSON-LD Schema
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Shyam Furniture & Traders",
  image: "https://shyamfurniture.com/og-image.jpg",
  "@id": "https://shyamfurniture.com",
  url: "https://shyamfurniture.com",
  telephone: "",
  email: "shyamfurniture1972@gmail.com",
  foundingDate: "1972",
  description:
    "Premium plywood, designer doors, elegant laminates, and professional hardware. Crafting excellence since 1972.",
  priceRange: "$$",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "250",
  },
  sameAs: [],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Premium Wood Materials",
    itemListElement: [
      {
        "@type": "OfferCatalog",
        name: "Plywood",
        description: "Premium marine and BWR plywood",
      },
      {
        "@type": "OfferCatalog",
        name: "Doors",
        description: "Designer flush doors and panel doors",
      },
      {
        "@type": "OfferCatalog",
        name: "Laminates",
        description: "Decorative and high-pressure laminates",
      },
      {
        "@type": "OfferCatalog",
        name: "Hardware",
        description: "Professional furniture hardware and fittings",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
