import HomeHeroSection from "@/components/sections/HomeHeroSection";
import HeaderSection from "@/components/sections/HeaderSection";
import HomeProcessSection from "@/components/sections/HomeProcessSection";
import HomeStatsSection from "@/components/sections/HomeStatsSection";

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
    ],
    makesOffer: {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Construction de bâtiments agricoles photovoltaïques",
        description:
          "Étude, conception et accompagnement de bâtiments agricoles valorisés par la production solaire.",
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <HeaderSection />
      <HomeHeroSection />
      <HomeStatsSection />
      <HomeProcessSection />
    </>
  );
}
