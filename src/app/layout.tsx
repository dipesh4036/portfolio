import { Suspense } from "react";
import type { Metadata } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { InsightsTracker } from "@/components/hero/insights-tracker";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { SoundProvider } from "@/components/sound/sound-provider";
import { ThemeProvider } from "@/components/theme/theme-provider";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const SITE_URL = "https://dipeshdev.site";
const SITE_TITLE = "Dipesh Sojitra — Software Engineer";
const SITE_DESCRIPTION =
  "Software engineer exploring design engineering, AI, and creative development.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s — Dipesh Sojitra",
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Dipesh Sojitra",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    creator: "@sojitra_di97768",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const structuredDataJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Dipesh Sojitra",
      alternateName: ["Dipesh", "Dipesh Developer"],
      jobTitle: "Software Engineer",
      url: SITE_URL,
      email: "mailto:dipeshpatel4036@gmail.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Ahmedabad",
        addressCountry: "IN",
      },
      knowsAbout: [
        "TypeScript",
        "Next.js",
        "React",
        "Node.js",
        "Python",
        "Design Engineering",
        "Artificial Intelligence",
      ],
      sameAs: [
        "https://github.com/dipesh4036",
        "https://x.com/sojitra_di97768",
        "https://www.linkedin.com/in/dipesh-sojitra/",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Dipesh Sojitra — Software Engineer",
      alternateName: "Dipesh Sojitra Portfolio",
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      publisher: {
        "@id": `${SITE_URL}/#person`,
      },
    },
  ],
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem("theme");
    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    var theme = stored === "dark" || stored === "light" ? stored : (prefersDark ? "dark" : "light");
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    document.documentElement.style.colorScheme = theme;
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${instrumentSerif.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredDataJsonLd),
          }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <ThemeProvider>
          <SoundProvider>
            <SmoothScroll />
            <Suspense
              fallback={
                <div className="h-[var(--navbar-height)] w-full border-b-[length:var(--border-width)] border-dashed border-border" />
              }
            >
              <Navbar />
            </Suspense>
            <main className="flex flex-1 flex-col">{children}</main>
            <Footer />
          </SoundProvider>
        </ThemeProvider>
        <Analytics />
        <Script
          defer
          src="https://cloud.umami.is/script.js"
          data-website-id="d2490055-28ad-4aac-b8d2-c1fd091362c2"
          strategy="afterInteractive"
        />
        <Suspense fallback={null}>
          <InsightsTracker />
        </Suspense>
      </body>
    </html>
  );
}
