import { Editable, Reveal, SectionHead, useContent } from "./ui";

export default function Roadmap() {
  const { c } = useContent();

  return (
    <section id="roadmap" data-rail="02" data-label="Roadmap" className="border-b border-line bg-panel/40">
      <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32 lg:px-14">
        <SectionHead code={c.roadmap.code} title="roadmap.title" note={c.roadmap.note} />

        <Reveal className="mt-8 max-w-[62ch] text-[1.0625rem] leading-relaxed text-mute lg:ml-[25%]">
          <Editable path="roadmap.intro" as="span" multiline ph="Roadmap introduction" />
        </Reveal>

        {/* horizontal timeline on desktop, vertical on mobile */}
        <div className="relative mt-16 grid gap-12 md:mt-24 md:grid-cols-3 md:gap-8">
          <span
            className="absolute top-2 bottom-2 left-[7px] w-px bg-[linear-gradient(180deg,rgba(72,201,184,0.55),rgba(244,245,246,0.14))] md:top-[7px] md:right-0 md:bottom-auto md:left-0 md:h-px md:w-auto md:bg-[linear-gradient(90deg,rgba(72,201,184,0.55),rgba(244,245,246,0.14))]"
            aria-hidden="true"
          />

          {c.phases.map((_, i) => (
            <Reveal key={i} delay={i * 110} className="relative pl-9 md:pt-9 md:pl-0">
              <span
                className="absolute top-1 left-0 h-[15px] w-[15px] rounded-full border border-teal bg-ink md:top-0"
                aria-hidden="true"
              >
                <span className="absolute inset-[3px] rounded-full bg-teal/70" />
              </span>

              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span className="label text-teal tnum">
                  <Editable path={`phases.${i}.id`} ph="Phase" />
                </span>
                <span className="label-sm text-mute/60 tnum">
                  <Editable path={`phases.${i}.window`} ph="Window" />
                </span>
              </div>

              <h3 className="mt-4 font-display text-[clamp(1.6rem,2.6vw,2.15rem)] leading-tight font-medium tracking-[-0.02em] text-fog">
                <Editable path={`phases.${i}.title`} ph="Phase title" />
              </h3>

              <p className="mt-4 max-w-[42ch] text-[0.9375rem] leading-[1.7] text-mute md:text-[1rem]">
                <Editable path={`phases.${i}.text`} as="span" multiline ph="Phase description" />
              </p>

              <span className="label-sm mt-6 hidden text-mute/35 md:block tnum">
                {String(i + 1).padStart(2, "0")} / {String(c.phases.length).padStart(2, "0")}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
