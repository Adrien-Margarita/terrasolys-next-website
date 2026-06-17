import FinalCtaSection from "@/components/sections/FinalCtaSection";
import ConstructionServiceDesignSection from "@/components/sections/construction-service/ConstructionServiceDesignSection";
import ConstructionServiceFaqSection from "@/components/sections/construction-service/ConstructionServiceFaqSection";
import ConstructionServiceHeroSection from "@/components/sections/construction-service/ConstructionServiceHeroSection";
import ConstructionServiceModelsSection from "@/components/sections/construction-service/ConstructionServiceModelsSection";
import ConstructionServiceProcessSection from "@/components/sections/construction-service/ConstructionServiceProcessSection";
import ConstructionServiceReadinessSection from "@/components/sections/construction-service/ConstructionServiceReadinessSection";
import ConstructionServiceUseCasesSection from "@/components/sections/construction-service/ConstructionServiceUseCasesSection";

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
      <FinalCtaSection
        copy="Vous envisagez la construction d'un bâtiment agricole photovoltaïque ? Enervia vous aide à cadrer l'usage, la toiture, la faisabilité solaire et les prochaines étapes du projet."
      />
    </>
  );
}
