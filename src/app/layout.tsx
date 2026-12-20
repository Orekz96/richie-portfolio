import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { personal, siteUrl } from "@/data/personal";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Richard Orekoya — Backend Engineering & Computer Science",
    template: "%s | Richard Orekoya",
  },
  description:
    "Richard Orekoya is a Computer Science student in Belgium developing toward backend engineering, with complementary full-stack, data engineering, and AI interests.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Richard Orekoya — Backend Engineering & Computer Science",
    description:
      "A Computer Science student building toward backend engineering through practical software projects.",
    siteName: "Richard Orekoya",
    locale: "en_BE",
  },
  twitter: {
    card: "summary_large_image",
    title: "Richard Orekoya — Backend Engineering & Computer Science",
    description:
      "A Computer Science student building toward backend engineering through practical software projects.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b0d0c",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personal.fullName,
  url: siteUrl,
  email: `mailto:${personal.email}`,
  jobTitle: "Computer Science Student",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Leuven",
    addressCountry: "BE",
  },
  sameAs: Object.values(personal.social),
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
