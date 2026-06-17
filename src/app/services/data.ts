import batimentAgricolePhotovoltaique from "@/app/images/batiment-agricole-photovoltaique.webp";
import champsSolaires from "@/app/images/champs-solaires.webp";
import ombrieresPhotovoltaique from "@/app/images/ombrieres-photovoltaique.webp";
import batimentAgricole from "@/app/images/batiment-agricole-equestre.webp";

export const services = [
  {
    slug: "construction-batiment-agricole-photovoltaique",
    label: "Construction",
    title: "Construction de bâtiment agricole photovoltaïque",
    description:
      "Enervia accompagne les exploitations agricoles dans la création de bâtiments neufs adaptés aux usages agricoles et valorisés par une toiture photovoltaïque.",
    image: batimentAgricole,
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
    title: "Rénovation de toiture photovoltaïque",
    description:
      "Rénover une toiture existante, traiter le fibrociment ou intégrer un désamiantage permet de sécuriser le bâtiment avant de le transformer en support photovoltaïque.",
    image: batimentAgricolePhotovoltaique,
    imagePosition: "62% center",
    benefits: [
      "Diagnostic de la couverture existante",
      "Désamiantage et remise à neuf possibles",
      "Préparation à l'installation photovoltaïque",
    ],
  },
  {
    slug: "ombriere-photovoltaique",
    label: "Ombrière",
    title: "Ombrière photovoltaïque",
    description:
      "Les ombrières photovoltaïques couvrent parkings, zones de circulation, aires de stockage ou espaces agricoles tout en produisant une énergie solaire locale.",
    image: ombrieresPhotovoltaique,
    imagePosition: "center 42%",
    benefits: [
      "Couverture de parkings et zones extérieures",
      "Réponse aux obligations de solarisation",
      "Production solaire locale intégrée au site",
    ],
  },
  {
    slug: "centrale-sol-photovoltaïque",
    label: "Centrale au sol",
    title: "Centrale photovoltaïque au sol",
    description:
      "Les centrales photovoltaïques au sol valorisent les terrains compatibles grâce à une implantation étudiée selon le foncier, le raccordement, l'environnement et les contraintes du site.",
    image: champsSolaires,
    imagePosition: "center 68%",
    benefits: [
      "Qualification du foncier disponible",
      "Implantation de centrale solaire optimisée",
      "Production d'énergie locale et durable",
    ],
  },
] as const;

export type Service = (typeof services)[number];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
