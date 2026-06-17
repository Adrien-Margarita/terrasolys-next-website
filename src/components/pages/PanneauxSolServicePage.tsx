import FinalCtaSection from "@/components/sections/FinalCtaSection";
import PanneauxSolServiceDesignSection from "@/components/sections/panneaux-sol-service/RenovationServiceDesignSection";
import PanneauxSolServiceFaqSection from "@/components/sections/panneaux-sol-service/RenovationServiceFaqSection";
import PanneauxSolServiceHeroSection from "@/components/sections/panneaux-sol-service/RenovationServiceHeroSection";
import PanneauxSolServiceProcessSection from "@/components/sections/panneaux-sol-service/RenovationServiceProcessSection";
import PanneauxSolServiceReadinessSection from "@/components/sections/panneaux-sol-service/RenovationServiceReadinessSection";
import PanneauxSolServiceUseCasesSection from "@/components/sections/panneaux-sol-service/RenovationServiceUseCasesSection";
import ServiceImageGallerySection from "@/components/sections/service-gallery/ServiceImageGallerySection";
import abrisPrairie from "@/app/images/abris-de-prairie.webp";
import champsSolaires from "@/app/images/champs-solaires.webp";

export default function PanneauxSolServicePage() {
  return (
    <>
      <PanneauxSolServiceHeroSection />
      <PanneauxSolServiceUseCasesSection />
      <PanneauxSolServiceDesignSection />
      <ServiceImageGallerySection
        title="Une centrale lisible sur le terrain."
        copy="Une centrale photovoltaïque au sol demande une lecture précise du foncier : orientation, accès, maintenance, paysage et raccordement doivent rester cohérents."
        images={[
          {
            src: champsSolaires,
            alt: "Centrale photovoltaïque au sol installée sur un terrain compatible",
            label: "Centrale au sol",
            caption: "Valoriser un foncier compatible avec une implantation solaire maîtrisée.",
          },
          {
            src: abrisPrairie,
            alt: "Structure photovoltaïque au sol sur terrain ouvert",
            label: "Structure basse",
            caption: "Composer avec les usages du terrain et les contraintes d'accès.",
          },
        ]}
      />
      <PanneauxSolServiceProcessSection />
      <PanneauxSolServiceReadinessSection />
      <PanneauxSolServiceFaqSection />
      <FinalCtaSection
        kicker="Qualifier votre foncier"
        titleFirstLine="Parlons de votre"
        titleSecondLine="terrain"
        titleHighlight="solaire"
        copy="Terrain compatible, friche, délaissé, zone technique ou foncier à valoriser : Enervia vous aide à vérifier la faisabilité, l'implantation, le raccordement et le montage d'une centrale photovoltaïque au sol."
      />
    </>
  );
}
