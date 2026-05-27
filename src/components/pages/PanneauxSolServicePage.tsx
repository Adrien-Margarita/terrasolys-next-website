import FinalCtaSection from "@/components/sections/FinalCtaSection";
import PanneauxSolServiceDesignSection from "@/components/sections/panneaux-sol-service/RenovationServiceDesignSection";
import PanneauxSolServiceFaqSection from "@/components/sections/panneaux-sol-service/RenovationServiceFaqSection";
import PanneauxSolServiceHeroSection from "@/components/sections/panneaux-sol-service/RenovationServiceHeroSection";
import PanneauxSolServiceProcessSection from "@/components/sections/panneaux-sol-service/RenovationServiceProcessSection";
import PanneauxSolServiceReadinessSection from "@/components/sections/panneaux-sol-service/RenovationServiceReadinessSection";
import PanneauxSolServiceUseCasesSection from "@/components/sections/panneaux-sol-service/RenovationServiceUseCasesSection";

export default function PanneauxSolServicePage() {
  return (
    <>
      <PanneauxSolServiceHeroSection />
      <PanneauxSolServiceUseCasesSection />
      <PanneauxSolServiceDesignSection />
      <PanneauxSolServiceProcessSection />
      <PanneauxSolServiceReadinessSection />
      <PanneauxSolServiceFaqSection />
      <FinalCtaSection
        kicker="Qualifier votre foncier"
        titleFirstLine="Parlons de votre"
        titleSecondLine="terrain"
        titleHighlight="solaire"
        copy="Terrain agricole compatible, friche, délaissé, zone technique ou foncier à valoriser : Enervia vous aide à vérifier la faisabilité, l'implantation, le raccordement et le montage d'un projet photovoltaïque au sol."
      />
    </>
  );
}
