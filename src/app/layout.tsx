import type { Metadata } from "next";
import { person } from "@/lib/data";
import "./globals.css";

const url = "https://srikrishnasowri.dev";

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: `${person.name} — ${person.title}`,
  description: person.tagline,
  keywords: ["Sri Krishna Sowri", "Software Developer", "Computer Vision", "YOLO", "FastAPI", "Python", "CBIT", "Portfolio"],
  authors: [{ name: person.name }],
  openGraph: {
    type: "website",
    url,
    title: `${person.name} — ${person.title}`,
    description: "Software Developer & Computer Vision Engineer. Builds industrial CV pipelines and full-stack systems.",
    siteName: person.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${person.name} — ${person.title}`,
    description: "Software Developer & Computer Vision Engineer.",
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  jobTitle: person.title,
  email: person.email,
  telephone: person.phone,
  address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressRegion: "Telangana", addressCountry: "IN" },
  alumniOf: "Chaitanya Bharathi Institute of Technology",
  sameAs: [person.links.linkedin, person.links.github],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#0d0d0f" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
