import type { Metadata } from "next";
import "./globals.css";
import Layout from "../components/Layout";
import ScrollToTop from "../components/ScrollToTop";
import I18nProvider from "../components/I18nProvider";

export const metadata: Metadata = {
  title: "Enterprise Ally 企業幫 - Corporate Services & Accounting in Hong Kong",
  description: "Enterprise Ally offers top-tier company registration, secretarial, accounting, and taxation services in Hong Kong. We help your business grow and stay compliant.",
  icons: {
    icon: "/logo.png",
  },
  openGraph: {
    title: "Enterprise Ally 企業幫",
    description: "Enterprise Ally 企業幫 - Accounting, Taxation, and Company Secretary Services in Hong Kong",
    url: "https://www.eally.com.hk",
    siteName: "Enterprise Ally 企業幫",
    images: [
      {
        url: "https://www.eally.com.hk/logo.png",
        width: 800,
        height: 600,
      },
    ],
    locale: "zh_HK",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Enterprise Ally 企業幫",
    description: "Enterprise Ally 企業幫 - Accounting, Taxation, and Company Secretary Services in Hong Kong",
    images: ["https://www.eally.com.hk/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    "name": "Enterprise Ally 企業幫",
    "alternateName": "Enterprise Ally",
    "url": "https://www.eally.com.hk",
    "logo": "https://www.eally.com.hk/logo.png",
    "image": "https://www.eally.com.hk/logo.png",
    "telephone": "+852-12345678",
    "email": "info@eally.com.hk",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Hong Kong",
      "addressCountry": "HK"
    },
    "areaServed": "Hong Kong",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+852-12345678",
      "contactType": "customer service",
      "availableLanguage": ["English", "Chinese"]
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "00:00",
      "closes": "23:59"
    }
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
        />
      </head>
      <body>
        <I18nProvider>
          <ScrollToTop />
          <Layout>{children}</Layout>
        </I18nProvider>
      </body>
    </html>
  );
}
