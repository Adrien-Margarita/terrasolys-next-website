import ServiceFaqSection from "@/components/sections/service-faq/ServiceFaqSection";
import { renovationServiceFaqItems } from "./renovationServiceData";

export default function RenovationServiceFaqSection() {
  return (
    <ServiceFaqSection
      animationKey="renovation"
      titleSecondLine="ombrière"
      description="Ces réponses cadrent les premières questions autour des ombrières photovoltaïques, des parkings concernés par la loi APER et de la faisabilité solaire d'un site."
      chips={["Parking", "Loi APER", "Solaire"]}
      items={renovationServiceFaqItems}
    />
  );
}
