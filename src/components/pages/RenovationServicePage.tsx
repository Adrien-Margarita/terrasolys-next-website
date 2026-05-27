import FinalCtaSection from "@/components/sections/FinalCtaSection";
import RenovationServiceDesignSection from "@/components/sections/renovation-service/RenovationServiceDesignSection";
import RenovationServiceFaqSection from "@/components/sections/renovation-service/RenovationServiceFaqSection";
import RenovationServiceHeroSection from "@/components/sections/renovation-service/RenovationServiceHeroSection";
import RenovationServiceProcessSection from "@/components/sections/renovation-service/RenovationServiceProcessSection";
import RenovationServiceReadinessSection from "@/components/sections/renovation-service/RenovationServiceReadinessSection";
import RenovationServiceUseCasesSection from "@/components/sections/renovation-service/RenovationServiceUseCasesSection";

export default function RenovationServicePage() {
  return (
    <>
      <RenovationServiceHeroSection />
      <RenovationServiceUseCasesSection />
      <RenovationServiceDesignSection />
      <RenovationServiceProcessSection />
      <RenovationServiceReadinessSection />
      <RenovationServiceFaqSection />
      <FinalCtaSection
        kicker="Lancer une étude"
        titleFirstLine="Parlons de votre"
        titleSecondLine="toiture"
        titleHighlight="agricole"
        copy="Vous envisagez une rénovation de toiture photovoltaïque agricole ? Enervia vous aide à vérifier l'état de la couverture, la faisabilité solaire et les prochaines étapes du projet."
      />
    </>
  );
}
