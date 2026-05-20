import HomeHeroSection from "@/components/sections/HomeHeroSection";
import HomeProcessSection from "@/components/sections/HomeProcessSection";
import HomeSolutionsSection from "@/components/sections/HomeSolutionsSection";
import HomeStatsSection from "@/components/sections/HomeStatsSection";
import HomeWhySection from "@/components/sections/HomeWhySection";

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Enervia",
    description:
      "Enervia accompagne les exploitations agricoles dans la création de bâtiments photovoltaïques adaptés à leurs usages.",
    areaServed: "France",
    knowsAbout: [
      "bâtiment agricole photovoltaïque",
      "construction agricole",
      "centrale photovoltaïque",
      "ombrière photovoltaïque",
      "toiture photovoltaïque",
      "rénovation de toiture photovoltaïque",
      "panneaux sol photovoltaïques",
    ],
    makesOffer: {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Construction de bâtiments agricoles photovoltaïques",
        description:
          "Étude, conception, rénovation de toiture, ombrières et panneaux au sol pour bâtiments agricoles valorisés par la production solaire.",
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <HomeHeroSection />
      <HomeStatsSection />
      <HomeProcessSection />
      <HomeSolutionsSection />
      <HomeWhySection />
    </>
  );
}
