import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Constellation from "@/components/constellation";
import Nav from "@/components/nav";
import SmoothCursor from "@/components/smooth-cursor";
import Footer from "@/components/footer";
import { site } from "@/lib/content";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} · AI in real operations`, template: `%s · ${site.name}` },
  description: site.description,
  openGraph: { type: "website", url: site.url, siteName: site.name, title: `${site.name} · AI in real operations`, description: site.description },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#0a0b0d" };

// Runs before paint so a saved light theme never flashes dark.
const themeScript = `try{if(localStorage.getItem("theme")==="light")document.documentElement.classList.add("light")}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Constellation />
        <Nav />
        <main className="relative z-[1]">{children}</main>
        <Footer />
        <SmoothCursor />
        <Analytics />
      </body>
    </html>
  );
}
