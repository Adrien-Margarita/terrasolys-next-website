import batimentAgricolePhotovoltaique from "@/app/images/batiment-agricole-photovoltaique.webp";
import champsSolaires from "@/app/images/champs-solaires.webp";

export const services = [
  {
    slug: "construction-batiment-agricole-photovoltaique",
    label: "Construction",
    title: "Construction de bâtiment agricole photovoltaïque",
    description:
      "Enervia accompagne les exploitations agricoles dans la création de bâtiments neufs adaptés aux usages agricoles et valorisés par une toiture photovoltaïque.",
    image: batimentAgricolePhotovoltaique,
    imagePosition: "center",
    benefits: [
      "Bâtiment conçu autour de l'usage agricole",
      "Toiture pensée pour la production solaire",
      "Accompagnement technique et administratif",
    ],
  },
  {
    slug: "renovation-toiture-photovoltaique",
    label: "Toitures",
    title: "Rénovation de toiture photovoltaïque agricole",
    description:
      "Rénover une toiture agricole existante permet de sécuriser le bâtiment tout en transformant la couverture en support de production photovoltaïque.",
    image: batimentAgricolePhotovoltaique,
    imagePosition: "62% center",
    benefits: [
      "Diagnostic de la couverture existante",
      "Rénovation adaptée au bâtiment",
      "Intégration d'une installation photovoltaïque",
    ],
  },
  {
    slug: "ombriere-photovoltaique-agricole",
    label: "Ombrière",
    title: "Ombrière photovoltaïque agricole",
    description:
      "Les ombrières photovoltaïques créent des espaces protégés pour les exploitations agricoles tout en produisant une énergie solaire locale.",
    image: champsSolaires,
    imagePosition: "center 42%",
    benefits: [
      "Protection des zones extérieures",
      "Valorisation des surfaces de circulation ou stockage",
      "Production solaire intégrée au site",
    ],
  },
  {
    slug: "panneaux-sol-photovoltaiques",
    label: "Panneaux au sol",
    title: "Panneaux sol photovoltaïques",
    description:
      "Les centrales photovoltaïques au sol valorisent les terrains adaptés grâce à une implantation étudiée selon le foncier et les contraintes agricoles.",
    image: champsSolaires,
    imagePosition: "center 68%",
    benefits: [
      "Étude du foncier disponible",
      "Implantation solaire optimisée",
      "Production d'énergie locale et durable",
    ],
  },
] as const;

export type Service = (typeof services)[number];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
