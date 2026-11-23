import type { Metadata, Viewport } from "next";
import { Caveat, Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--font-instrument" });
const sans = Geist({ subsets: ["latin"], variable: "--font-geist" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });
const hand = Caveat({ subsets: ["latin"], variable: "--font-caveat" });

const url = "https://dipeshdev.site";
const title = "Dipesh Sojitra | Software Developer in Ahmedabad";
const description =
  "Dipesh Sojitra is a software developer in Ahmedabad, India, building fast, well-designed web apps with React, Next.js, Node.js and PostgreSQL. See his projects, UI/UX work and experience.";

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: { default: title, template: "%s | Dipesh Sojitra" },
  description,
  keywords: ["Dipesh Sojitra", "software developer Ahmedabad", "React developer", "Next.js developer", "UI UX portfolio", "web developer India"],
  authors: [{ name: "Dipesh Sojitra", url }],
  alternates: { canonical: "/" },
  openGraph: { type: "website", url, siteName: "Dipesh Sojitra", title, description, locale: "en_IN" },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [{ media: "(prefers-color-scheme: dark)", color: "#0e0e0e" }, { media: "(prefers-color-scheme: light)", color: "#ffffff" }],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person", "@id": `${url}/#me`, name: "Dipesh Sojitra", alternateName: "Sojitra Dipesh", url,
      jobTitle: "Software Developer",
      worksFor: { "@type": "Organization", name: "Qurious Click" },
      address: { "@type": "PostalAddress", addressLocality: "Ahmedabad", addressCountry: "IN" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "Parul University" },
      knowsAbout: ["React", "Next.js", "Node.js", "PostgreSQL", "UI/UX", "Web development"],
      sameAs: ["https://github.com/dipesh4036", "https://www.linkedin.com/in/dipesh-sojitra"],
    },
    { "@type": "WebSite", "@id": `${url}/#site`, url, name: "Dipesh Sojitra", publisher: { "@id": `${url}/#me` } },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${serif.variable} ${sans.variable} ${mono.variable} ${hand.variable}`}>
      <head>
        <link rel="alternate" type="application/rss+xml" title="Dipesh Sojitra's RSS Feed" href="/feed.xml" />
      </head>
      <body className="antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
