import type { Metadata } from "next";
import ServicesPageContent from "@/components/pages/ServicesPage";

export const metadata: Metadata = {
  title: "Services photovoltaïques",
  description:
    "Découvrez les solutions Enervia pour construire, rénover ou valoriser un site avec le photovoltaïque : bâtiments, toitures, ombrières et centrales solaires au sol.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  return <ServicesPageContent />;
}
