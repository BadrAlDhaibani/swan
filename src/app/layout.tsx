import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import { site } from "@/config/site";
import { hairSalonJsonLd } from "@/lib/structured-data";
import { howToBook } from "@/lib/booking";
import { pageMetadata } from "@/lib/metadata";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBookingBar } from "@/components/MobileBookingBar";
import { RevealObserver } from "@/components/RevealObserver";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

const description =
  `Swan Salon & Skin is a calm, welcoming hair salon for haircuts, styling, Redken colour, highlights, balayage and treatments. ${howToBook}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  ...pageMetadata({ title: `${site.name} | Hair Salon`, description, path: "/", absoluteTitle: true }),
  title: {
    default: `${site.name} | Hair Salon`,
    template: `%s | ${site.name}`,
  },
  applicationName: site.name,
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  themeColor: "#F6F0E8",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = JSON.stringify(hairSalonJsonLd()).replace(/</g, "\\u003c");

  return (
    <html
      lang="en-CA"
      className={`${cormorant.variable} ${jost.variable}`}
      // Lets Next jump instantly on route changes while #anchor links stay smooth.
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        {/* Marks JS as available so scroll-reveal styles only apply when they can be undone. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="flex min-h-screen flex-col antialiased">
        <a
          href="#main"
          className="sr-only z-50 rounded-full bg-espresso px-5 py-3 text-sm text-cream focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer />
        <MobileBookingBar />
        <RevealObserver />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      </body>
    </html>
  );
}
