import OmbriereServiceDesignSection from "@/components/sections/ombriere-service/RenovationServiceDesignSection";
import OmbriereServiceFaqSection from "@/components/sections/ombriere-service/RenovationServiceFaqSection";
import OmbriereServiceHeroSection from "@/components/sections/ombriere-service/RenovationServiceHeroSection";
import OmbriereServiceProcessSection from "@/components/sections/ombriere-service/RenovationServiceProcessSection";
import OmbriereServiceReadinessSection from "@/components/sections/ombriere-service/RenovationServiceReadinessSection";
import OmbriereServiceUseCasesSection from "@/components/sections/ombriere-service/RenovationServiceUseCasesSection";
import ServiceImageGallerySection from "@/components/sections/service-gallery/ServiceImageGallerySection";
import ServiceContactSection from "@/components/sections/service-contact/ServiceContactSection";
import abrisPrairie from "@/app/images/abris-de-prairie.webp";
import ombrieresPhotovoltaique from "@/app/images/ombrieres-photovoltaique.webp";

export default function OmbriereServicePage() {
  return (
    <>
      <OmbriereServiceHeroSection />
      <OmbriereServiceUseCasesSection />
      <OmbriereServiceDesignSection />
      <ServiceImageGallerySection
        title="Des structures solaires visibles et utiles."
        copy="Une ombrière photovoltaïque doit protéger les usages au sol, respecter les flux du site et créer une surface de production lisible."
        images={[
          {
            src: ombrieresPhotovoltaique,
            alt: "Ombrières photovoltaïques sur parking",
            label: "Parking solaire",
            caption: "Couvrir les stationnements sans perdre la lisibilité des circulations.",
          },
          {
            src: abrisPrairie,
            alt: "Structure photovoltaïque en prairie",
            label: "Zone extérieure",
            caption: "Adapter la structure aux contraintes du terrain et des usages.",
          },
        ]}
      />
      <OmbriereServiceProcessSection />
      <OmbriereServiceReadinessSection />
      <OmbriereServiceFaqSection />
      <ServiceContactSection
        kicker="Cadrer votre ombrière"
        projectType="Ombrière"
        serviceLabel="Ombrière photovoltaïque"
        title="Parlons de votre"
        highlight="parking solaire"
        copy="Parking d'entreprise, centre commercial, collectivité, exploitation agricole ou aire de stockage : Enervia vous aide à vérifier la surface, les usages, le raccordement et les obligations réglementaires de votre projet d'ombrière photovoltaïque."
        messagePlaceholder="Type de parking ou zone extérieure, nombre de places, surface, contraintes de circulation ou réglementation..."
      />
    </>
  );
}
