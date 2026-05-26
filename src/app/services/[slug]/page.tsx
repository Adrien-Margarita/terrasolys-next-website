import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ConstructionServicePage from "@/components/pages/ConstructionServicePage";
import { constructionServiceFaqItems } from "@/components/sections/construction-service/constructionServiceData";
import { getService, services } from "../data";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    return {};
  }

  if (slug === "construction-batiment-agricole-photovoltaique") {
    return {
      title: "Construction bâtiment agricole photovoltaïque",
      description:
        "Enervia accompagne la construction de bâtiments agricoles photovoltaïques, hangars agricoles solaires et toitures productives pour les exploitations agricoles en France.",
      keywords: [
        "Enervia",
        "construction bâtiment agricole photovoltaïque",
        "bâtiment agricole photovoltaïque",
        "hangar agricole photovoltaïque",
        "hangar agricole solaire",
        "construction bâtiment agricole",
        "bâtiment agricole solaire",
        "toiture photovoltaïque agricole",
      ],
      openGraph: {
        title: "Construction de bâtiment agricole photovoltaïque | Enervia",
        description:
          "Construire un bâtiment agricole utile à l'exploitation et valorisé par une toiture photovoltaïque avec Enervia.",
        type: "website",
      },
    };
  }

  return {
    title: service.title,
    description: service.description,
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    notFound();
  }

  if (slug === "construction-batiment-agricole-photovoltaique") {
    const serviceStructuredData = {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Construction de bâtiment agricole photovoltaïque",
      alternateName: [
        "Hangar agricole photovoltaïque",
        "Bâtiment agricole solaire",
        "Construction de hangar agricole solaire",
      ],
      provider: {
        "@type": "Organization",
        name: "Enervia",
      },
      areaServed: "France",
      serviceType: "Construction de bâtiments agricoles photovoltaïques",
      description:
        "Enervia accompagne les exploitations agricoles dans la construction de bâtiments agricoles photovoltaïques utiles, durables et adaptés aux usages agricoles.",
      keywords:
        "Enervia, bâtiment agricole photovoltaïque, hangar agricole photovoltaïque, construction bâtiment agricole, hangar agricole solaire",
    };

    const faqStructuredData = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: constructionServiceFaqItems.map((item) => ({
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceStructuredData) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
        />
        <ConstructionServicePage />
      </>
    );
  }

  return (
    <main className="min-h-screen bg-cyprus text-white">
      <section className="relative flex min-h-screen items-center overflow-hidden px-[19px] py-[128px] md:px-[64px]">
        <div
          className="absolute inset-0 bg-cover"
          style={{
            backgroundImage: `url(${service.image.src})`,
            backgroundPosition: service.imagePosition,
          }}
        />
        <div className="absolute inset-0 bg-cyprus/62" />
        <div className="absolute inset-0 bg-gradient-to-r from-cyprus via-cyprus/70 to-cyprus/20" />

        <div className="relative z-10 mx-auto w-[1524px] max-w-full">
          <Link
            href="/services"
            className="mb-8 inline-flex text-[15px] font-medium text-white/62 transition hover:text-white"
          >
            Services
          </Link>
          <p className="mb-6 text-[15px] font-medium uppercase tracking-[0.22em] text-primary">
            {service.label}
          </p>
          <h1 className="max-w-[1050px] text-[clamp(46px,7vw,132px)] font-semibold leading-[0.92] tracking-[-0.05em]">
            {service.title}
          </h1>
          <p className="mt-8 max-w-[720px] text-[clamp(20px,1.6vw,30px)] leading-[1.38] text-white/78">
            {service.description}
          </p>
          <ul className="mt-10 flex max-w-[860px] flex-wrap gap-3">
            {service.benefits.map((benefit) => (
              <li
                key={benefit}
                className="rounded-full border border-white/16 bg-white/10 px-4 py-2 text-[15px] font-medium text-white/82 backdrop-blur-md"
              >
                {benefit}
              </li>
            ))}
          </ul>
          <Link
            href="/contact"
            className="mt-10 inline-flex h-12 items-center rounded-full bg-primary px-6 text-[16px] font-semibold text-white"
          >
            Étudier mon projet
          </Link>
        </div>
      </section>
    </main>
  );
}
