import ServiceFaqSection from "@/components/sections/service-faq/ServiceFaqSection";
import { renovationServiceFaqItems } from "./renovationServiceData";

export default function RenovationServiceFaqSection() {
  return (
    <ServiceFaqSection
      animationKey="renovation"
      titleSecondLine="centrale"
      description="Ces réponses cadrent les premières questions autour d'une centrale photovoltaïque au sol, de la qualification foncière et de la faisabilité solaire d'un terrain."
      chips={["Foncier", "Études", "Raccordement"]}
      items={renovationServiceFaqItems}
    />
  );
}
