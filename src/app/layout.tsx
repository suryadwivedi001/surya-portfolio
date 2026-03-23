import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollAnimator } from "@/components/layout/ScrollAnimator";
import { ThemeSwitcher } from "@/components/layout/ThemeSwitcher";
import { HashScroller } from "@/components/layout/HashScroller";
import { TopBanner } from "@/components/layout/TopBanner";
import { SITE_CONFIG } from "@/lib/constants";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair-display" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${SITE_CONFIG.name} | ${SITE_CONFIG.title}`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: ["AI Orchestration", "Product Leader", "TechOps", "AI Agents", "FuturePath.AI", "B2B SaaS"],
  authors: [{ name: SITE_CONFIG.name }],
  openGraph: { type: "website", locale: "en_US", url: SITE_CONFIG.url, siteName: SITE_CONFIG.name },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-accent focus:text-white focus:rounded-lg focus:text-sm focus:font-medium"
        >
          Skip to content
        </a>
        <TopBanner />
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
        <ScrollAnimator />
        <ThemeSwitcher />
        <HashScroller />
      </body>
    </html>
  );
}
