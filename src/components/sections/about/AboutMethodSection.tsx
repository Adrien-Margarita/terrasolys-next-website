import { processSteps } from "./aboutData";

export default function AboutMethodSection() {
  return (
    <section
      id="methode"
      data-about-pin-section
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-white px-[19px] py-[92px] md:px-[64px] md:py-[96px] xl:py-8"
    >
      <div className="absolute inset-x-0 top-0 h-[38%] bg-mist" />
      <div className="relative mx-auto w-[1524px] max-w-full">
        <div data-about-reveal className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="mb-5 text-[13px] font-semibold uppercase tracking-[0.2em] text-primary">
              Méthode
            </p>
            <h2 className="max-w-[820px] text-[clamp(32px,3.7vw,56px)] font-semibold leading-[1.02] tracking-[clamp(-0.6px,-0.04vw,-0.2px)]">
              Un processus maîtrisé, de la prospection au suivi projet.
            </h2>
          </div>
          <p className="max-w-[720px] text-[clamp(17px,1.08vw,20px)] leading-[1.45] text-cyprus/66">
            Chaque projet est cadré avant engagement : besoin du client, usage
            du site, faisabilité technique, contraintes administratives et
            modèle économique.
          </p>
        </div>

        <ol data-about-stagger className="mt-12 grid gap-3 md:grid-cols-2 xl:mt-6 xl:grid-cols-3 xl:gap-2">
          {processSteps.map((step, index) => {
            const highlighted = step === "Validation du modèle";
            return (
              <li
                key={step}
                className={[
                  "relative min-h-[170px] overflow-hidden rounded-[8px] border p-5 shadow-[0_18px_60px_rgba(11,33,49,0.07)] xl:min-h-[92px] xl:p-3.5",
                  highlighted
                    ? "border-primary bg-cyprus text-white xl:row-span-2 xl:min-h-[192px]"
                    : "border-cyprus/10 bg-white text-cyprus",
                ].join(" ")}
              >
                {highlighted ? (
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_76%_18%,rgba(113,138,214,0.44),transparent_34%)]" />
                ) : null}
                <div className="relative z-10 flex h-full flex-col justify-between">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-primary">
                    Étape {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3
                    className={[
                      "mt-10 max-w-[360px] font-semibold leading-[1.05] tracking-[-0.035em] xl:mt-4",
                      highlighted
                        ? "text-[clamp(28px,2.6vw,36px)] text-white"
                        : "text-[clamp(20px,1.45vw,23px)] text-cyprus",
                    ].join(" ")}
                  >
                    {step}
                  </h3>
                  {highlighted ? (
                    <p className="mt-7 max-w-[360px] text-[16px] leading-[1.5] text-white/68 xl:mt-4 xl:text-[13px] xl:leading-[1.35]">
                      Le modèle retenu doit être cohérent avec le site, les usages,
                      les contraintes techniques et les objectifs du porteur de projet.
                    </p>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
