import missionImg from "../assets/mission.jpg";
import { Editable, Reveal, SectionHead, useContent } from "./ui";

export default function Mission() {
  const { c } = useContent();

  return (
    <section id="manifesto" data-rail="01" data-label="Mission" className="border-b border-line">
      <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32 lg:px-14">
        <SectionHead code={c.mission.code} title="mission.title" note={c.mission.note} />

        <div className="mt-14 grid gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-10">
          {/* manifesto body — deliberately wide measure */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="font-display text-[clamp(1.35rem,2.4vw,1.9rem)] leading-[1.35] font-normal tracking-[-0.015em] text-fog">
                <Editable path="mission.lead" as="span" multiline ph="Mission lead statement" />
              </p>
            </Reveal>

            <div className="mt-9 space-y-6 border-t border-line pt-9 text-[1.0625rem] leading-[1.75] text-mute">
              {c.mission.paragraphs.map((_, i) => (
                <Reveal key={i} delay={i * 60}>
                  <p>
                    <Editable
                      path={`mission.paragraphs.${i}`}
                      as="span"
                      multiline
                      ph={`Manifesto paragraph ${i + 1}`}
                    />
                  </p>
                </Reveal>
              ))}
            </div>
          </div>

          {/* specimen plate */}
          <Reveal className="lg:col-span-4 lg:col-start-9" delay={120}>
            <figure className="plate relative overflow-hidden">
              <img
                src={missionImg}
                alt="Micrograph plate: cellular tissue network"
                className="aspect-[4/5] w-full object-cover opacity-85"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,18,20,0)_45%,rgba(16,18,20,0.85)_100%)]" />
              <figcaption className="label absolute right-4 bottom-4 left-4 text-mute">
                <Editable path="mission.figure" ph="Figure caption" />
              </figcaption>
            </figure>

            <dl className="mt-6 divide-y divide-line border-y border-line">
              {[
                ["Programme", "Independent · Open R&D Initiative"],
                ["Status", "Phase 01 · Foundation"],
                ["Reporting", "Quarterly, publicly logged"],
              ].map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-6 py-3.5">
                  <dt className="label text-mute/60">{k}</dt>
                  <dd className="font-mono text-[0.8125rem] text-fog/90 tnum">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* early-participation benefits */}
        <div className="mt-16 grid gap-px overflow-hidden border border-line bg-[rgba(244,245,246,0.1)] md:mt-24 md:grid-cols-3">
          {c.benefits.map((_, i) => (
            <Reveal key={i} delay={i * 90} className="group relative bg-ink transition-colors duration-500 hover:bg-panel">
              <span className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-teal transition-transform duration-500 ease-out group-hover:scale-x-100" />
              <div className="flex h-full flex-col p-7 md:p-8">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-xl font-medium tracking-[-0.01em] text-fog">
                    <Editable path={`benefits.${i}.title`} ph="Card title" />
                  </h3>
                  <span className="label-sm text-mute/40 tnum">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <p className="mt-4 text-[0.9375rem] leading-relaxed text-mute">
                  <Editable path={`benefits.${i}.text`} as="span" multiline ph="Card description" />
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
