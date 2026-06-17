import abrisPrairieAgrivoltaiqueVue1 from "@/app/images/abris-prairie-agrivoltaique-vue-1.jpg";
import abrisPrairieAgrivoltaiqueVue2 from "@/app/images/abris-de-prairie.webp";
import batiment60x30SansPoteauxVue1 from "@/app/images/batiment-60x30-sans-poteaux-vue-1.jpg";
import batiment60x30SansPoteauxVue2 from "@/app/images/batiment-60x30-sans-poteaux-vue-2.jpg";
import batiment60x40SansPoteauxVue1 from "@/app/images/batiment-60-40.webp";
import batiment60x40SansPoteauxVue2 from "@/app/images/batiment-equestre.webp";
import batiment81mSansPoteauxVue1 from "@/app/images/batiment-81m-vue1.webp";
import batiment81mSansPoteauxVue2 from "@/app/images/batiment-81m-vue2.webp";

export const proofItems = [
  { value: "40 +", label: "personnes mobilisées" },
  { value: "100 %", label: "projet étudié sur mesure" },
  { value: "1", label: "interlocuteur unique" },
];

export const useCases = [
  {
    title: "Stockage agricole",
    text: "Matériel, fourrage, céréales ou intrants : le bâtiment est dimensionné autour de vos flux et de vos volumes.",
  },
  {
    title: "Élevage et abris",
    text: "Hauteur utile, ventilation, lumière, circulation et protection sont intégrées dès la conception.",
  },
  {
    title: "Atelier et logistique",
    text: "Un hangar agricole photovoltaïque peut devenir un espace de travail robuste, accessible et évolutif.",
  },
];

export const designPillars = [
  "Usage agricole prioritaire",
  "Charpente et couverture adaptées",
  "Toiture photovoltaïque valorisée",
  "Projet étudié selon le foncier",
  "Accompagnement administratif",
  "Vision long terme de l'exploitation",
];

export const processSteps = [
  {
    number: "01",
    title: "Analyse du besoin agricole",
    text: "Enervia part de l'activité : stockage, élevage, matériel, accès, circulation et contraintes du site.",
  },
  {
    number: "02",
    title: "Étude de faisabilité solaire",
    text: "Orientation, surface de toiture, raccordement, puissance potentielle et cohérence économique sont étudiés.",
  },
  {
    number: "03",
    title: "Conception du bâtiment",
    text: "Le bâtiment agricole photovoltaïque est pensé comme un outil de travail avant d'être une surface de production.",
  },
  {
    number: "04",
    title: "Montage du projet",
    text: "Les étapes techniques, administratives et partenaires sont coordonnées pour sécuriser la trajectoire.",
  },
  {
    number: "05",
    title: "Construction et mise en service",
    text: "Le projet avance jusqu'à la livraison d'un bâtiment fonctionnel, durable et prêt à produire.",
  },
];

export const projectChecks = [
  {
    title: "Un usage clairement défini",
    text: "Stockage, élevage, atelier, abri matériel ou développement d'activité : la construction doit répondre à un besoin réel de l'exploitation.",
  },
  {
    title: "Une toiture prête à produire",
    text: "La charpente, la couverture, l'orientation et la surface disponible sont étudiées pour accueillir une installation photovoltaïque cohérente.",
  },
  {
    title: "Une trajectoire maîtrisée",
    text: "Enervia structure les étapes du bâtiment agricole photovoltaïque pour garder une vision claire entre faisabilité, conception et réalisation.",
  },
];

export const buildingModels = [
  {
    title: "Bâtiment 60 x 40 m",
    subtitle: "Sans poteaux intérieurs",
    badge: "Unique en France",
    images: [
      {
        src: batiment60x40SansPoteauxVue1,
        alt: "Vue aérienne d'un bâtiment agricole photovoltaïque 60 par 40 mètres",
      },
      {
        src: batiment60x40SansPoteauxVue2,
        alt: "Vue de face d'un bâtiment agricole 60 par 40 mètres sans poteaux intérieurs",
      },
    ],
    specs: [
      "Point le plus bas : 4 m",
      "Point le plus haut : 7 m",
      "Espace entre chaque poteau : 6 m",
      "Faible inclinaison pour s'adapter à l'orientation du site",
    ],
  },
  {
    title: "Abri de prairie 60 x 10 m",
    subtitle: "Justifiable en agrivoltaïque",
    images: [
      {
        src: abrisPrairieAgrivoltaiqueVue1,
        alt: "Vue aérienne d'un abri de prairie photovoltaïque",
      },
      {
        src: abrisPrairieAgrivoltaiqueVue2,
        alt: "Structure d'abri de prairie photovoltaïque en sous-face",
      },
    ],
    specs: [
      "Point le plus bas : 2,50 m à 3 m",
      "Point le plus haut : 4,50 m à 5 m",
      "Espace entre chaque poteau : 6 m",
      "Modèle orienté plein sud",
    ],
  },
  {
    title: "Bâtiment 60 x 30 m",
    subtitle: "Sans poteaux intérieurs",
    images: [
      {
        src: batiment60x30SansPoteauxVue1,
        alt: "Charpente de bâtiment agricole 60 par 30 mètres en cours de montage",
      },
      {
        src: batiment60x30SansPoteauxVue2,
        alt: "Vue intérieure d'un bâtiment agricole 60 par 30 mètres sans poteaux intérieurs",
      },
    ],
    specs: [
      "Point le plus bas : 4 m",
      "Point le plus haut : 7 m",
      "Espace entre chaque poteau : 6 m",
      "Faible inclinaison pour s'adapter à l'orientation du site",
    ],
  },
  {
    title: "Bâtiment 81 m",
    subtitle: "Avec ou sans casquette selon le modèle",
    images: [
      {
        src: batiment81mSansPoteauxVue1,
        alt: "Vue aérienne d'un bâtiment agricole photovoltaïque de 81 mètres",
      },
      {
        src: batiment81mSansPoteauxVue2,
        alt: "Vue de face d'un bâtiment agricole photovoltaïque de 81 mètres",
      },
    ],
    specs: [
      "Modèle n°1 : 81 x 19 m avec casquette",
      "Modèle n°2 : 81 x 17 m sans poteaux intérieurs",
      "Point le plus bas : 3,86 m",
      "Point le plus haut : 7,66 m",
      "Modèles orientés plein sud",
    ],
  },
];

export const constructionServiceFaqItems = [
  {
    question: "Qu'est-ce qu'un bâtiment agricole photovoltaïque ?",
    answer:
      "Un bâtiment agricole photovoltaïque est une construction destinée à un usage agricole, comme le stockage, l'élevage ou l'abri de matériel, dont la toiture accueille une installation solaire.",
  },
  {
    question: "Pourquoi construire un hangar agricole solaire avec Enervia ?",
    answer:
      "Enervia part de l'exploitation avant de parler panneaux : usage du bâtiment, accès, hauteur, couverture, raccordement et faisabilité solaire sont étudiés ensemble.",
  },
  {
    question: "Quels usages peut accueillir un bâtiment agricole photovoltaïque ?",
    answer:
      "Il peut servir au stockage de matériel, fourrage ou céréales, à l'élevage, à l'abri d'engins, à la logistique ou à l'organisation quotidienne d'une exploitation.",
  },
  {
    question: "La toiture photovoltaïque peut-elle aider à financer le bâtiment ?",
    answer:
      "La production solaire peut contribuer à l'équilibre économique du projet. La réponse dépend de la surface, de la structure, du raccordement et du montage retenu.",
  },
  {
    question: "Quelle surface faut-il pour un hangar agricole photovoltaïque ?",
    answer:
      "La surface dépend du besoin agricole et du potentiel solaire recherché. L'orientation, l'inclinaison, les ombres et le raccordement influencent la faisabilité.",
  },
  {
    question: "Enervia intervient-il sur toute la France ?",
    answer:
      "Enervia accompagne des projets agricoles en France selon la faisabilité du site, les contraintes techniques et la cohérence du projet de construction.",
  },
  {
    question: "Quelles sont les étapes d'un projet de construction agricole solaire ?",
    answer:
      "Le projet passe généralement par l'analyse du besoin, l'étude de faisabilité, la conception, le montage administratif et technique, puis la construction et la mise en service.",
  },
];
