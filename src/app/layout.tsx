import type { Metadata } from "next";
import {
  Playfair_Display,
  Plus_Jakarta_Sans,
  Noto_Serif_Bengali,
} from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { getPublishedArticles } from "@/lib/articles";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const notoBengali = Noto_Serif_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-bengali",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "The Bengal Meridian — Truth. Perspective. Progress.",
    template: "%s | The Bengal Meridian",
  },
  description:
    "The Bengal Meridian (tbmeridian.com) is an authoritative international digital news portal and broadcast media brand under Elitebanga Group.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://tbmeridian.com"
  ),
  icons: {
    icon: [{ url: "/logo/tbm_favicon.jpg", type: "image/jpeg" }],
    shortcut: "/logo/tbm_favicon.jpg",
    apple: "/logo/tbm_favicon.jpg",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const articles = await getPublishedArticles();

  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} ${notoBengali.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-white text-[#374151]">
        <LanguageProvider>
          <SiteHeader articles={articles} />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </LanguageProvider>
      </body>
    </html>
  );
}
