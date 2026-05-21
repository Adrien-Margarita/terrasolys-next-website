import HomeHeroSection from "@/components/sections/HomeHeroSection";
import HomeFinalCtaSection from "@/components/sections/HomeFinalCtaSection";
import HomeFaqSection from "@/components/sections/HomeFaqSection";
import HomeProcessSection from "@/components/sections/HomeProcessSection";
import HomeSolutionsSection from "@/components/sections/HomeSolutionsSection";
import HomeStatsSection from "@/components/sections/HomeStatsSection";
import HomeWhySection from "@/components/sections/HomeWhySection";
import { faqItems } from "@/components/sections/homeFaqData";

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
  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
      />
      <HomeHeroSection />
      <HomeStatsSection />
      <HomeProcessSection />
      <HomeSolutionsSection />
      <HomeWhySection />
      <HomeFaqSection />
      <HomeFinalCtaSection />
    </>
  );
}
