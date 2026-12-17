import type { Metadata } from "next";
import { Figtree, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { siteContent } from "@/data/content";
import { ThemeProvider } from "@/components/ThemeProvider";
import { MotionProvider } from "@/components/MotionPrimitives";
import { CustomCursor } from "@/components/CustomCursor";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-figtree",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteContent.seo.url),
  title: {
    default: siteContent.seo.title,
    template: "%s · Shashank Gupta",
  },
  description: siteContent.seo.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: siteContent.seo.locale,
    url: siteContent.seo.url,
    siteName: siteContent.seo.siteName,
    title: siteContent.seo.title,
    description: siteContent.seo.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteContent.seo.title,
    description: siteContent.seo.description,
  },
};

const themeInitScript = `
  try {
    var saved = localStorage.getItem('portfolio-theme');
    if (saved === 'dark') document.documentElement.classList.add('dark');
  } catch (e) {}
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteContent.personSchema.name,
    jobTitle: siteContent.personSchema.jobTitle,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: siteContent.personSchema.alumniOf,
    },
    sameAs: siteContent.personSchema.sameAs,
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${figtree.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-canvas font-sans text-ink selection:bg-accent-solid/20 selection:text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-pill-bg focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-pill-text"
        >
          Skip to main content
        </a>
        <ThemeProvider>
          <MotionProvider>
            <CustomCursor />
            <Navbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
