import { audiences } from "./aboutData";

export default function AboutAudiencesSection() {
  return (
    <section
      data-about-pin-section
      className="flex min-h-[100svh] items-center bg-white px-[19px] py-[92px] md:px-[64px] md:py-[96px] xl:py-14"
    >
      <div className="mx-auto w-[1524px] max-w-full">
        <div data-about-reveal className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="mb-5 text-[13px] font-semibold uppercase tracking-[0.2em] text-primary">
              Publics accompagnés
            </p>
            <h2 className="max-w-[860px] text-[clamp(34px,4.1vw,66px)] font-semibold leading-[1.02] tracking-[clamp(-0.6px,-0.04vw,-0.2px)]">
              Pour qui travaillons-nous ?
            </h2>
          </div>
          <p className="max-w-[760px] text-[clamp(18px,1.18vw,22px)] leading-[1.55] text-cyprus/66">
            ENERVIA intervient auprès des porteurs de projets qui souhaitent
            valoriser un site, et auprès des partenaires capables de développer
            ou financer des projets photovoltaïques structurés.
          </p>
        </div>
        <div data-about-stagger className="mt-12 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {audiences.map((audience) => (
            <div
              key={audience}
              className="rounded-[8px] border border-cyprus/10 bg-mist p-5 text-[18px] font-semibold leading-[1.25] text-cyprus/74"
            >
              {audience}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
