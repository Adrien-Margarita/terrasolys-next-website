import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import type { CSSProperties, ReactNode } from "react";
import PageTransition from "@/components/layout/PageTransition";
import FooterSection from "@/components/sections/FooterSection";
import HeaderSection from "@/components/sections/HeaderSection";
import constants from "@/constants";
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
  title: {
    default: "Enervia - Bâtiments agricoles photovoltaïques",
    template: "%s | Enervia",
  },
  description:
    "Enervia accompagne les exploitations agricoles dans la construction de bâtiments photovoltaïques adaptés aux usages agricoles, aux toitures solaires et aux ombrières.",
  keywords: [
    "bâtiment agricole photovoltaïque",
    "construction bâtiment agricole",
    "hangar photovoltaïque agricole",
    "toiture photovoltaïque agricole",
    "ombrière photovoltaïque",
    "rénovation toiture photovoltaïque",
    "panneaux sol photovoltaïques",
    "centrale photovoltaïque agricole",
    "Enervia",
  ],
  openGraph: {
    title: "Enervia - Bâtiments agricoles photovoltaïques",
    description:
      "Construction et accompagnement de bâtiments agricoles photovoltaïques pour exploitations agricoles.",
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
        <HeaderSection />
        <div className="flex-1">
          <PageTransition>{children}</PageTransition>
        </div>
        <FooterSection />
      </body>
    </html>
  );
}
