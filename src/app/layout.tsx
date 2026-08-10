import type { Metadata } from "next";
import { person } from "@/lib/data";
import "./globals.css";

const url = "https://srikrishnasowri.dev";

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: `${person.name} — Software Developer & 3D Systems Engineer`,
  description: person.tagline,
  keywords: ["Sri Krishna Sowri", "Software Developer", "Cybersecurity", "CognoDB", "openCypher", "FastAPI", "Computer Vision", "YOLO", "Portfolio"],
  authors: [{ name: person.name }],
  openGraph: {
    type: "website",
    url,
    title: `${person.name} — Software Developer & Systems Engineer`,
    description: person.tagline,
    siteName: person.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${person.name} — Software Developer`,
    description: person.tagline,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#0C0C0C" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Kanit:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,300;1,400;1,700;1,900&family=JetBrains+Mono:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#0C0C0C] text-[#D7E2EA] font-sans antialiased overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
