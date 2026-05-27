import FinalCtaSection from "@/components/sections/FinalCtaSection";
import OmbriereServiceDesignSection from "@/components/sections/ombriere-service/RenovationServiceDesignSection";
import OmbriereServiceFaqSection from "@/components/sections/ombriere-service/RenovationServiceFaqSection";
import OmbriereServiceHeroSection from "@/components/sections/ombriere-service/RenovationServiceHeroSection";
import OmbriereServiceProcessSection from "@/components/sections/ombriere-service/RenovationServiceProcessSection";
import OmbriereServiceReadinessSection from "@/components/sections/ombriere-service/RenovationServiceReadinessSection";
import OmbriereServiceUseCasesSection from "@/components/sections/ombriere-service/RenovationServiceUseCasesSection";

export default function OmbriereServicePage() {
  return (
    <>
      <OmbriereServiceHeroSection />
      <OmbriereServiceUseCasesSection />
      <OmbriereServiceDesignSection />
      <OmbriereServiceProcessSection />
      <OmbriereServiceReadinessSection />
      <OmbriereServiceFaqSection />
      <FinalCtaSection
        kicker="Cadrer votre ombrière"
        titleFirstLine="Parlons de votre"
        titleSecondLine="parking"
        titleHighlight="solaire"
        copy="Parking d'entreprise, centre commercial, collectivité, exploitation agricole ou aire de stockage : Enervia vous aide à vérifier la surface, les usages, le raccordement et les obligations réglementaires de votre projet d'ombrière photovoltaïque."
      />
    </>
  );
}
