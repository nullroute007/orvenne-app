import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], variable: "--font-cormorant" });
const sans = Inter({ subsets: ["latin"], variable: "--font-inter" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: "400", variable: "--font-plex" });

const url = "https://orvenneedesign.vercel.app";
const title = "ORVENNE — Architecture you can wear";
const description = "An interactive fashion store design concept for apparel, footwear and eyewear, by Ahmad Shabbir.";

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title,
  description,
  keywords: ["fashion web design", "ecommerce concept", "GSAP animation", "Next.js portfolio"],
  authors: [{ name: "Ahmad Shabbir", url: "https://ahmedsidhu.vercel.app" }],
  openGraph: { title, description, url, siteName: "ORVENNE", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#F6F5F2" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "ORVENNE",
  url,
  description,
  creator: { "@type": "Person", name: "Ahmad Shabbir", url: "https://ahmedsidhu.vercel.app" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body className="font-sans antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}