import { keyFigures } from "./aboutData";

export default function AboutCapacitySection() {
  return (
    <section
      data-about-pin-section
      className="flex min-h-[100svh] items-center bg-cyprus px-[19px] py-[92px] text-white md:px-[64px] md:py-[96px] xl:py-14"
    >
      <div className="mx-auto w-[1524px] max-w-full">
        <div data-about-reveal className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="mb-5 text-[13px] font-semibold uppercase tracking-[0.2em] text-primary">
              Capacité
            </p>
            <h2 className="max-w-[860px] text-[clamp(34px,4.1vw,66px)] font-semibold leading-[1.02] tracking-[clamp(-0.6px,-0.04vw,-0.2px)]">
              Une organisation capable de traiter des projets variés.
            </h2>
          </div>
          <p className="max-w-[760px] text-[clamp(18px,1.18vw,22px)] leading-[1.55] text-white/64">
            Les volumes doivent rester lisibles, qualifiés et compatibles avec
            une logique de projet sérieuse : produire plus, oui, mais sans
            perdre la qualité de sélection.
          </p>
        </div>

        <div data-about-stagger className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {keyFigures.map((figure) => (
            <article
              key={`${figure.value}-${figure.unit}`}
              className="rounded-[8px] border border-white/12 bg-white/8 p-6 backdrop-blur-md"
            >
              <p className="text-[clamp(36px,4.3vw,72px)] font-semibold leading-none tracking-[-0.055em] text-primary">
                {figure.value}
              </p>
              <p className="mt-3 text-[13px] font-semibold uppercase tracking-[0.16em] text-white/52">
                {figure.unit}
              </p>
              <p className="mt-7 text-[16px] leading-[1.45] text-white/66">
                {figure.label}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
