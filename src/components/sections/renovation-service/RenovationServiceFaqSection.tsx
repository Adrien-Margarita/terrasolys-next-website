import ServiceFaqSection from "@/components/sections/service-faq/ServiceFaqSection";
import { renovationServiceFaqItems } from "./renovationServiceData";

export default function RenovationServiceFaqSection() {
  return (
    <ServiceFaqSection
      animationKey="renovation"
      titleSecondLine="rénovation"
      description="Ces réponses cadrent les premières questions autour d'une toiture agricole à rénover, d'une couverture photovoltaïque et de la faisabilité solaire du bâtiment."
      chips={["Diagnostic", "Toiture", "Solaire"]}
      items={renovationServiceFaqItems}
    />
  );
}
