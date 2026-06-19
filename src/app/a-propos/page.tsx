import type { Metadata } from "next";
import AboutPageContent from "@/components/pages/AboutPage";

export const metadata: Metadata = {
  title: "À propos d'ENERVIA | Solutions photovoltaïques professionnelles",
  description:
    "ENERVIA accompagne les agriculteurs, entreprises, propriétaires, collectivités et partenaires solaires dans la qualification et la sécurisation de projets photovoltaïques.",
  keywords: [
    "solutions photovoltaïques professionnelles",
    "bâtiment photovoltaïque",
    "rénovation toiture photovoltaïque",
    "ombrière photovoltaïque",
    "centrale solaire au sol",
    "projet photovoltaïque",
    "sourcing foncier photovoltaïque",
    "sécurisation foncière",
    "agriculteurs photovoltaïque",
    "entreprise photovoltaïque",
    "développeurs solaires",
    "ENERVIA",
  ],
  alternates: {
    canonical: "/a-propos",
  },
  openGraph: {
    title: "À propos d'ENERVIA | Solutions photovoltaïques professionnelles",
    description:
      "Bâtiments, toitures, ombrières, centrales au sol : ENERVIA qualifie et structure les projets photovoltaïques professionnels.",
    type: "website",
  },
};

export default function AboutPage() {
  return <AboutPageContent />;
}
