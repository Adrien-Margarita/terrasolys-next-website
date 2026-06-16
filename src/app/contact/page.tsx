import type { Metadata } from "next";
import ContactPage from "@/components/pages/ContactPage";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez Enervia pour étudier un projet de bâtiment agricole photovoltaïque, rénovation de toiture, ombrière ou panneaux solaires au sol.",
  alternates: {
    canonical: "/contact",
  },
};

export default function Contact() {
  return <ContactPage />;
}
