import { perspectives } from "./aboutData";

export default function AboutPerspectivesSection() {
  return (
    <section
      data-about-pin-section
      className="flex min-h-[100svh] items-center bg-cyprus px-[19px] py-[92px] text-white md:px-[64px] md:py-[96px] xl:py-14"
    >
      <div className="mx-auto w-[1524px] max-w-full">
        <div data-about-reveal className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="mb-5 text-[13px] font-semibold uppercase tracking-[0.2em] text-primary">
              Perspectives
            </p>
            <h2 className="max-w-[860px] text-[clamp(34px,4.1vw,66px)] font-semibold leading-[1.02] tracking-[clamp(-0.6px,-0.04vw,-0.2px)]">
              Perspectives 2026-2028.
            </h2>
          </div>
          <p className="max-w-[760px] text-[clamp(18px,1.18vw,22px)] leading-[1.55] text-white/64">
            Une trajectoire ambitieuse mais crédible, centrée sur la qualité
            du pipeline et la structuration du suivi projet.
          </p>
        </div>
        <div data-about-stagger className="mt-12 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {perspectives.map((item) => (
            <article
              key={item}
              className="rounded-[8px] border border-white/12 bg-white/8 p-6 text-[22px] font-semibold leading-[1.18] tracking-[-0.03em]"
            >
              {item}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
