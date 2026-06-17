import type { Metadata } from "next";
import AboutPageContent from "@/components/pages/AboutPage";

export const metadata: Metadata = {
  title: "À propos d'Enervia",
  description:
    "Découvrez Enervia, société spécialisée dans l'accompagnement de projets photovoltaïques professionnels : bâtiments, toitures, ombrières et centrales au sol.",
  alternates: {
    canonical: "/a-propos",
  },
};

export default function AboutPage() {
  return <AboutPageContent />;
}
