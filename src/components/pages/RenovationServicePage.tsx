import RenovationServiceDesignSection from "@/components/sections/renovation-service/RenovationServiceDesignSection";
import RenovationServiceFaqSection from "@/components/sections/renovation-service/RenovationServiceFaqSection";
import RenovationServiceHeroSection from "@/components/sections/renovation-service/RenovationServiceHeroSection";
import RenovationServiceProcessSection from "@/components/sections/renovation-service/RenovationServiceProcessSection";
import RenovationServiceReadinessSection from "@/components/sections/renovation-service/RenovationServiceReadinessSection";
import RenovationServiceUseCasesSection from "@/components/sections/renovation-service/RenovationServiceUseCasesSection";
import ServiceImageGallerySection from "@/components/sections/service-gallery/ServiceImageGallerySection";
import ServiceContactSection from "@/components/sections/service-contact/ServiceContactSection";
import batimentAgricolePhotovoltaique from "@/app/images/batiment-agricole-photovoltaique.webp";
import renovationToiture from "@/app/images/renovation-toiture.webp";

export default function RenovationServicePage() {
  return (
    <>
      <RenovationServiceHeroSection />
      <RenovationServiceUseCasesSection />
      <RenovationServiceDesignSection />
      <ServiceImageGallerySection
        title="Des toitures remises en état avant de produire."
        copy="Rénovation, remplacement de couverture, traitement du fibrociment ou désamiantage : la toiture doit redevenir saine, étanche et compatible avec une installation photovoltaïque."
        images={[
          {
            src: renovationToiture,
            alt: "Rénovation de toiture photovoltaïque avec remise à neuf de la couverture",
            label: "Toiture rénovée",
            caption: "Une couverture saine pour préparer la production solaire.",
          },
          {
            src: batimentAgricolePhotovoltaique,
            alt: "Bâtiment professionnel avec toiture photovoltaïque",
            label: "Support solaire",
            caption: "Un bâtiment existant transformé en surface photovoltaïque utile.",
          },
        ]}
      />
      <RenovationServiceProcessSection />
      <RenovationServiceReadinessSection />
      <RenovationServiceFaqSection />
      <ServiceContactSection
        kicker="Lancer une étude"
        projectType="Rénovation toiture"
        serviceLabel="Rénovation de toiture photovoltaïque"
        title="Parlons de votre"
        highlight="toiture solaire"
        copy="Vous envisagez une rénovation de toiture photovoltaïque, une remise à neuf de couverture ou un désamiantage avant installation solaire ? Enervia vous aide à vérifier l'état du bâtiment, la faisabilité solaire et les prochaines étapes du projet."
        messagePlaceholder="État de la toiture, présence éventuelle d'amiante/fibrociment, surface approximative, localisation..."
      />
    </>
  );
}
