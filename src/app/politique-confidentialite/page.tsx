import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Politique de confidentialité Enervia : données personnelles, formulaire de contact, cookies, mesure d'audience et droits RGPD.",
  alternates: {
    canonical: "/politique-confidentialite",
  },
};

const privacySections = [
  {
    title: "Responsable du traitement",
    content: [
      "Le responsable du traitement des données personnelles est ENERVIA SRO, Tichá 40a, 81102 Bratislava, Slovaquie.",
      "Pour toute demande relative aux données personnelles : contact@enervia.org.",
    ],
  },
  {
    title: "Données collectées",
    content: [
      "Lorsque vous utilisez le formulaire de contact, ENERVIA SRO peut collecter les données suivantes : nom, téléphone, adresse email, type de projet, message transmis et informations techniques nécessaires à la sécurisation du formulaire.",
      "Le site peut également traiter certaines informations techniques liées à la navigation, notamment via les cookies nécessaires, la mesure d'audience ou les outils de protection anti-spam.",
    ],
  },
  {
    title: "Finalités des traitements",
    content: [
      "Les données sont utilisées pour répondre aux demandes envoyées via le formulaire de contact, qualifier les projets, assurer la sécurité du site, prévenir les usages abusifs et améliorer l'expérience utilisateur.",
      "Les données de mesure d'audience ne sont utilisées qu'avec votre accord lorsque le consentement aux cookies de mesure est accepté.",
    ],
  },
  {
    title: "Base légale",
    content: [
      "Le traitement des demandes de contact repose sur l'intérêt légitime d'ENERVIA SRO à répondre aux sollicitations reçues et, le cas échéant, sur les démarches précontractuelles initiées par l'utilisateur.",
      "Les cookies de mesure d'audience reposent sur le consentement de l'utilisateur.",
      "Les traitements liés à la sécurité du site et à la prévention des abus reposent sur l'intérêt légitime d'ENERVIA SRO à protéger ses services.",
    ],
  },
  {
    title: "Destinataires et prestataires",
    content: [
      "Les données transmises via le formulaire sont destinées à ENERVIA SRO.",
      "Certaines données peuvent être traitées par des prestataires techniques nécessaires au fonctionnement du site : Vercel pour l'hébergement, Resend pour l'envoi des emails, Cloudflare Turnstile pour la protection anti-spam et Google Analytics 4 pour la mesure d'audience lorsque vous y consentez.",
      "Ces prestataires peuvent traiter des données hors de l'Espace économique européen selon leurs propres mécanismes de conformité et garanties contractuelles.",
    ],
  },
  {
    title: "Durée de conservation",
    content: [
      "Les demandes de contact sont conservées pendant la durée nécessaire au traitement de la demande, puis peuvent être archivées jusqu'à trois ans à compter du dernier échange afin d'assurer le suivi commercial et administratif.",
      "Les données liées aux cookies et à la mesure d'audience sont conservées selon les durées définies par les outils concernés et les choix de consentement de l'utilisateur.",
    ],
  },
  {
    title: "Cookies et mesure d'audience",
    content: [
      "Le site utilise des cookies nécessaires à son fonctionnement. Ces cookies ne nécessitent pas de consentement.",
      "Avec votre accord, le site peut utiliser des cookies de mesure d'audience afin de comprendre l'utilisation du site et d'améliorer ses pages.",
      "Vous pouvez modifier votre choix à tout moment depuis le lien « Gestion des cookies » présent dans le footer.",
    ],
  },
  {
    title: "Protection anti-spam",
    content: [
      "Le formulaire de contact est protégé par Cloudflare Turnstile afin de limiter les soumissions automatisées et abusives.",
      "Cette protection peut impliquer le traitement de données techniques nécessaires à la vérification de l'interaction avec le formulaire.",
    ],
  },
  {
    title: "Vos droits",
    content: [
      "Conformément à la réglementation applicable en matière de protection des données, vous disposez d'un droit d'accès, de rectification, d'effacement, d'opposition, de limitation du traitement et, lorsque applicable, d'un droit à la portabilité de vos données.",
      "Vous pouvez exercer ces droits en écrivant à contact@enervia.org.",
      "Vous disposez également du droit d'introduire une réclamation auprès de l'autorité de contrôle compétente si vous estimez que vos droits ne sont pas respectés.",
    ],
  },
  {
    title: "Sécurité  SRO",
    content: [
      "ENERVIA SRO met en place des mesures techniques et organisationnelles raisonnables afin de protéger les données transmises via le site contre l'accès non autorisé, l'altération, la perte ou la divulgation.",
      "Le formulaire de contact applique notamment une validation serveur, une limitation de fréquence, une protection anti-spam et un nettoyage des contenus transmis.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="bg-mist text-cyprus">
      <section className="relative overflow-hidden bg-cyprus px-[19px] pb-20 pt-[144px] text-white md:px-[64px] md:pb-28 md:pt-[168px]">
        <div className="absolute inset-0 bg-[linear-gradient(125deg,rgba(108,141,214,0.28)_0%,transparent_34%,rgba(255,255,255,0.08)_70%,transparent_100%)]" />
        <div className="relative z-10 mx-auto w-[1120px] max-w-full">
          <p className="mb-6 text-[15px] font-medium uppercase tracking-[0.22em] text-white/62">
            Données personnelles
          </p>
          <h1 className="max-w-[980px] text-[clamp(46px,6vw,112px)] font-semibold leading-[0.96] tracking-[-0.045em]">
            Politique de confidentialité
          </h1>
          <p className="mt-7 max-w-[760px] text-[20px] leading-[1.45] text-white/72">
            Découvrez comment ENERVIA SRO collecte, utilise et protège les données personnelles transmises via le site.
          </p>
        </div>
      </section>

      <section className="px-[19px] py-20 md:px-[64px] md:py-28">
        <div className="mx-auto grid w-[1120px] max-w-full gap-6">
          {privacySections.map((section) => (
            <article
              key={section.title}
              className="rounded-[18px] border border-cyprus/10 bg-white p-6 shadow-[0_22px_70px_rgba(11,33,49,0.08)] md:p-8"
            >
              <h2 className="text-[clamp(28px,2.6vw,42px)] font-semibold leading-[1.05] tracking-[-0.04em]">
                {section.title}
              </h2>
              <div className="mt-5 grid gap-3 text-[17px] leading-[1.6] text-cyprus/68">
                {section.content.map((item) => (
                  <p key={item}>{item}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
