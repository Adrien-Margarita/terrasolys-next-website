import ServiceFaqSection from "@/components/sections/service-faq/ServiceFaqSection";
import { constructionServiceFaqItems } from "./constructionServiceData";

export default function ConstructionServiceFaqSection() {
  return (
    <ServiceFaqSection
      animationKey="construction"
      titleSecondLine="construction"
      description="Ces réponses cadrent les premières questions autour d'un bâtiment agricole photovoltaïque, d'un hangar agricole solaire ou d'une toiture productive."
      chips={["Usage", "Toiture", "Projet"]}
      items={constructionServiceFaqItems}
    />
  );
}
