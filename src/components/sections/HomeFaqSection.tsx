import ServiceFaqSection from "@/components/sections/service-faq/ServiceFaqSection";
import { faqItems } from "./homeFaqData";

export default function HomeFaqSection() {
  return (
    <ServiceFaqSection
      animationKey="home"
      titleSecondLine="projet"
      description="Les premiers échanges servent à clarifier le besoin, la faisabilité et le bon format photovoltaïque pour votre exploitation."
      chips={["Étude", "Faisabilité", "Projet"]}
      items={faqItems}
    />
  );
}
