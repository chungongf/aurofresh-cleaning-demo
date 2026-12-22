import type { Metadata, Viewport } from "next";
import { DM_Sans, Inter } from "next/font/google";
import { DisclaimerBanner } from "@/components/DisclaimerBanner";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileBar } from "@/components/MobileBar";
import { BUSINESS_NAME, OG_IMAGE, SITE_URL } from "@/lib/site";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://chungongf.github.io"),
  title: {
    default: "Aurofresh Cleaning | House & Commercial Cleaning in Orlando, FL",
    template: "%s | Aurofresh Cleaning",
  },
  description:
    "Residential and commercial cleaning in Downtown Orlando, College Park, Thornton Park, Winter Park & Maitland. Book in 3 steps or call Aurofresh Cleaning at (321) 594-6660.",
  applicationName: BUSINESS_NAME,
  openGraph: {
    siteName: BUSINESS_NAME,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Bright, freshly cleaned living room — illustrative concept visual",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [OG_IMAGE],
  },
  alternates: {
    canonical: `${SITE_URL}/`,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0D9488",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white font-sans text-navy">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <DisclaimerBanner />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileBar />
      </body>
    </html>
  );
}
