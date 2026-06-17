import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";
import type { CSSProperties, ReactNode } from "react";
import CookieConsent from "@/components/analytics/CookieConsent";
import GoogleAnalytics from "@/components/analytics/GoogleAnalytics";
import PageTransition from "@/components/layout/PageTransition";
import OrganizationJsonLd from "@/components/seo/OrganizationJsonLd";
import FooterSection from "@/components/sections/FooterSection";
import HeaderSection from "@/components/sections/HeaderSection";
import constants from "@/constants";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Enervia - Projets photovoltaïques professionnels",
    template: "%s | Enervia",
  },
  description:
    "Enervia accompagne les projets photovoltaïques professionnels : bâtiments agricoles, toitures solaires, ombrières photovoltaïques et centrales solaires au sol.",
  keywords: [
    "bâtiment agricole photovoltaïque",
    "construction bâtiment agricole",
    "hangar photovoltaïque agricole",
    "toiture photovoltaïque agricole",
    "ombrière photovoltaïque",
    "rénovation toiture photovoltaïque",
    "centrale photovoltaïque au sol",
    "panneaux sol photovoltaïques",
    "centrale photovoltaïque agricole",
    "Enervia",
  ],
  openGraph: {
    title: "Enervia - Projets photovoltaïques professionnels",
    description:
      "Construction, rénovation et valorisation photovoltaïque pour bâtiments, toitures, ombrières et centrales au sol.",
    locale: "fr_FR",
    siteName: "Enervia",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const colorVariables = Object.fromEntries(
    Object.entries(constants.colors).map(([name, value]) => [`--${name}`, value]),
  ) as CSSProperties;

  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      style={colorVariables}
    >
      <body className="min-h-full flex flex-col">
        <OrganizationJsonLd />
        <PageTransition>
          <HeaderSection />
          <div className="flex-1">{children}</div>
          <FooterSection />
        </PageTransition>
        <Suspense fallback={null}>
          <GoogleAnalytics />
        </Suspense>
        <CookieConsent />
      </body>
    </html>
  );
}
