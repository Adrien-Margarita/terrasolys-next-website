import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import ConstructionServicePage from "@/components/pages/ConstructionServicePage";
import OmbriereServicePage from "@/components/pages/OmbriereServicePage";
import PanneauxSolServicePage from "@/components/pages/PanneauxSolServicePage";
import RenovationServicePage from "@/components/pages/RenovationServicePage";
import { constructionServiceFaqItems } from "@/components/sections/construction-service/constructionServiceData";
import { renovationServiceFaqItems as ombriereServiceFaqItems } from "@/components/sections/ombriere-service/renovationServiceData";
import { renovationServiceFaqItems as panneauxSolServiceFaqItems } from "@/components/sections/panneaux-sol-service/renovationServiceData";
import { renovationServiceFaqItems } from "@/components/sections/renovation-service/renovationServiceData";
import { siteUrl } from "@/lib/site";
import { getService, services } from "../data";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

const serviceProvider = {
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: "ENERVIA",
};

const serializeJsonLd = (data: unknown) =>
  JSON.stringify(data).replace(/</g, "\\u003c");

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  if (slug === "ombriere-photovoltaique-agricole") {
    return {
      alternates: {
        canonical: "/services/ombriere-photovoltaique",
      },
    };
  }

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
      alternates: {
        canonical: "/services/construction-batiment-agricole-photovoltaique",
      },
    };
  }

  if (slug === "renovation-toiture-photovoltaique") {
    return {
      title: "Rénovation toiture photovoltaïque et désamiantage",
      description:
        "Enervia accompagne la rénovation de toitures photovoltaïques, la remise à neuf de couvertures, le traitement du fibrociment et le désamiantage avant installation solaire.",
      keywords: [
        "Enervia",
        "rénovation toiture photovoltaïque",
        "désamiantage toiture photovoltaïque",
        "rénovation toiture amiante",
        "toiture fibrociment photovoltaïque",
        "rénovation couverture photovoltaïque",
        "remplacement toiture avant panneaux solaires",
        "toiture bâtiment photovoltaïque",
        "rénovation hangar photovoltaïque",
      ],
      openGraph: {
        title: "Rénovation toiture photovoltaïque et désamiantage | Enervia",
        description:
          "Rénover une toiture existante, traiter le fibrociment ou intégrer un désamiantage pour préparer une installation photovoltaïque durable.",
        type: "website",
      },
      alternates: {
        canonical: "/services/renovation-toiture-photovoltaique",
      },
    };
  }

  if (slug === "ombriere-photovoltaique") {
    return {
      title: "Ombrière photovoltaïque parking et agricole",
      description:
        "Enervia accompagne les projets d'ombrières photovoltaïques pour parkings, entreprises, collectivités, sites agricoles et surfaces extérieures concernées par la loi APER.",
      keywords: [
        "Enervia",
        "ombrière photovoltaïque",
        "ombrière photovoltaïque parking",
        "ombrière solaire parking",
        "ombrière parking loi APER",
        "ombrière photovoltaïque agricole",
        "parking photovoltaïque",
        "solarisation parking",
        "couverture parking photovoltaïque",
      ],
      alternates: {
        canonical: "/services/ombriere-photovoltaique",
      },
      openGraph: {
        title: "Ombrière photovoltaïque parking et agricole | Enervia",
        description:
          "Couvrir un parking, une aire extérieure ou une zone agricole avec une ombrière photovoltaïque utile, réglementaire et productive.",
        type: "website",
      },
    };
  }

  if (slug === "centrale-sol-photovoltaïque") {
    return {
      title: "Centrale photovoltaïque au sol",
      description:
        "Enervia accompagne les projets de centrales photovoltaïques au sol : qualification foncière, faisabilité solaire, implantation, raccordement et montage en France.",
      keywords: [
        "Enervia",
        "centrale photovoltaïque au sol",
        "centrale solaire au sol",
        "parc photovoltaïque au sol",
        "terrain photovoltaïque",
        "installation photovoltaïque au sol",
        "panneaux photovoltaïques au sol",
        "panneaux sol photovoltaïques",
        "foncier solaire",
        "projet solaire au sol",
      ],
      alternates: {
        canonical: "/services/centrale-sol-photovoltaïque",
      },
      openGraph: {
        title: "Centrale photovoltaïque au sol | Enervia",
        description:
          "Valoriser un terrain compatible avec une centrale solaire au sol étudiée autour du foncier, du raccordement et des contraintes du site.",
        type: "website",
      },
    };
  }

  return {
    title: service.title,
    description: service.description,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;

  if (slug === "ombriere-photovoltaique-agricole") {
    permanentRedirect("/services/ombriere-photovoltaique");
  }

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
      provider: serviceProvider,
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
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(serviceStructuredData) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqStructuredData) }}
        />
        <ConstructionServicePage />
      </>
    );
  }

  if (slug === "renovation-toiture-photovoltaique") {
    const serviceStructuredData = {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Rénovation de toiture photovoltaïque et désamiantage",
      alternateName: [
        "Rénovation toiture photovoltaïque",
        "Désamiantage toiture photovoltaïque",
        "Remplacement toiture fibrociment",
        "Rénovation couverture photovoltaïque",
      ],
      provider: serviceProvider,
      areaServed: "France",
      serviceType: "Rénovation de toitures et préparation photovoltaïque",
      description:
        "Enervia accompagne la rénovation de toitures existantes, la remise à neuf de couvertures, le traitement du fibrociment, le désamiantage et l'intégration photovoltaïque sur bâtiments professionnels.",
      keywords:
        "Enervia, rénovation toiture photovoltaïque, désamiantage toiture, toiture fibrociment photovoltaïque, rénovation couverture photovoltaïque, bâtiment photovoltaïque",
    };

    const faqStructuredData = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: renovationServiceFaqItems.map((item) => ({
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
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(serviceStructuredData) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqStructuredData) }}
        />
        <RenovationServicePage />
      </>
    );
  }

  if (slug === "ombriere-photovoltaique") {
    const serviceStructuredData = {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Ombrière photovoltaïque",
      alternateName: [
        "Ombrière photovoltaïque parking",
        "Ombrière solaire parking",
        "Parking photovoltaïque",
        "Ombrière photovoltaïque agricole",
      ],
      provider: serviceProvider,
      areaServed: "France",
      serviceType: "Conception et accompagnement de projets d'ombrières photovoltaïques",
      description:
        "Enervia accompagne les entreprises, collectivités, exploitations agricoles et propriétaires de parkings dans l'étude, le cadrage et la réalisation d'ombrières photovoltaïques.",
      keywords:
        "Enervia, ombrière photovoltaïque, ombrière photovoltaïque parking, ombrière solaire parking, parking photovoltaïque, loi APER",
    };

    const faqStructuredData = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: ombriereServiceFaqItems.map((item) => ({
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
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(serviceStructuredData) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqStructuredData) }}
        />
        <OmbriereServicePage />
      </>
    );
  }

  if (slug === "centrale-sol-photovoltaïque") {
    const serviceStructuredData = {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Centrale photovoltaïque au sol",
      alternateName: [
        "Centrale solaire au sol",
        "Installation photovoltaïque au sol",
        "Parc photovoltaïque au sol",
        "Panneaux photovoltaïques au sol",
      ],
      provider: serviceProvider,
      areaServed: "France",
      serviceType: "Étude et accompagnement de projets de centrales photovoltaïques au sol",
      description:
        "Enervia accompagne les exploitations, entreprises et propriétaires fonciers dans la qualification, l'implantation et le montage de projets de centrales photovoltaïques au sol.",
      keywords:
        "Enervia, centrale photovoltaïque au sol, centrale solaire au sol, parc photovoltaïque au sol, panneaux photovoltaïques au sol, terrain photovoltaïque, foncier solaire",
    };

    const faqStructuredData = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: panneauxSolServiceFaqItems.map((item) => ({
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
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(serviceStructuredData) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqStructuredData) }}
        />
        <PanneauxSolServicePage />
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
