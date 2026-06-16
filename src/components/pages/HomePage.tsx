import HomeHeroSection from "@/components/sections/HomeHeroSection";
import FinalCtaSection from "@/components/sections/FinalCtaSection";
import HomeFaqSection from "@/components/sections/HomeFaqSection";
import HomePresenceSection from "@/components/sections/HomePresenceSection";
import HomeProcessSection from "@/components/sections/HomeProcessSection";
import HomeSolutionsSection from "@/components/sections/HomeSolutionsSection";
import HomeStatsSection from "@/components/sections/HomeStatsSection";
import { faqItems } from "@/components/sections/homeFaqData";

export default function HomePage() {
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
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqStructuredData).replace(/</g, "\\u003c"),
        }}
      />
      <HomeHeroSection />
      <HomeStatsSection />
      <HomeProcessSection />
      <HomeSolutionsSection />
      <HomePresenceSection />
      <HomeFaqSection />
      <FinalCtaSection />
    </>
  );
}
