import ConstructionServiceDesignSection from "@/components/sections/construction-service/ConstructionServiceDesignSection";
import ConstructionServiceFaqSection from "@/components/sections/construction-service/ConstructionServiceFaqSection";
import ConstructionServiceHeroSection from "@/components/sections/construction-service/ConstructionServiceHeroSection";
import ConstructionServiceModelsSection from "@/components/sections/construction-service/ConstructionServiceModelsSection";
import ConstructionServiceProcessSection from "@/components/sections/construction-service/ConstructionServiceProcessSection";
import ConstructionServiceReadinessSection from "@/components/sections/construction-service/ConstructionServiceReadinessSection";
import ConstructionServiceUseCasesSection from "@/components/sections/construction-service/ConstructionServiceUseCasesSection";
import ServiceContactSection from "@/components/sections/service-contact/ServiceContactSection";

export default function ConstructionServicePage() {
  return (
    <>
      <ConstructionServiceHeroSection />
      <ConstructionServiceUseCasesSection />
      <ConstructionServiceDesignSection />
      <ConstructionServiceModelsSection />
      <ConstructionServiceProcessSection />
      <ConstructionServiceReadinessSection />
      <ConstructionServiceFaqSection />
      <ServiceContactSection
        projectType="Construction"
        serviceLabel="Construction de bâtiment photovoltaïque"
        title="Parlons de votre"
        highlight="bâtiment solaire"
        copy="Vous envisagez la construction d'un bâtiment agricole photovoltaïque ? Enervia vous aide à cadrer l'usage, la toiture, la faisabilité solaire et les prochaines étapes du projet."
        messagePlaceholder="Usage prévu, dimensions souhaitées, localisation, contraintes agricoles ou accès au site..."
      />
    </>
  );
}
