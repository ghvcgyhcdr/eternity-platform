import heroImg from "../assets/hero.jpg";
import { Editable, ArrowRight, scrollToId, useContent } from "./ui";

/** Analytical trace — hand-written polyline, drawn on load. */
const TRACE =
  "M0 74 H70 L76 46 L82 74 H150 L158 24 L166 74 H230 L236 56 L242 74 H300 L310 12 L320 74 H390 L396 52 L402 74 H470 L480 34 L490 74 H560 L566 60 L572 74 H640 L650 18 L660 74 H730 L736 50 L742 74 H810 L820 30 L830 74 H900 L906 58 L912 74 H980 L990 22 L1000 74 H1070 L1076 54 L1082 74 H1150 L1160 38 L1170 74 H1200";

export default function Hero() {
  const { c } = useContent();

  return (
    <section
      id="hero"
      data-rail="00"
      data-label="Overview"
      className="relative isolate overflow-hidden border-b border-line"
    >
      {/* cold-lit cryo rack, bleeding off the right edge */}
      <div className="absolute inset-0 -z-10">
        <img
          src={heroImg}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-[72%_50%]"
          fetchPriority="high"
        />
        <div className="hero-scrim absolute inset-0" />
        <div className="grid-lines absolute inset-0 opacity-80" />
      </div>

      <div className="relative mx-auto flex min-h-[calc(100svh_-_3.5rem)] max-w-[1400px] flex-col justify-center px-6 pt-24 pb-14 md:px-10 md:pt-28 lg:px-14">
        <div className="max-w-[64rem]">
          <p className="fade-up label flex items-center gap-3 text-teal" style={{ animationDelay: "80ms" }}>
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-teal" />
            <Editable path="hero.eyebrow" ph="Eyebrow" />
          </p>

          <h1
            className="fade-up mt-7 font-display text-[clamp(2.5rem,7vw,6rem)] leading-[0.98] font-medium tracking-[-0.035em] text-fog"
            style={{ animationDelay: "160ms" }}
          >
            <Editable path="hero.title1" as="span" className="block" ph="Headline line 1" />
            <Editable path="hero.title2" as="span" className="block text-teal" ph="Headline line 2" />
          </h1>

          <p
            className="fade-up mt-8 max-w-[48ch] text-[1.0625rem] leading-relaxed text-mute md:text-xl"
            style={{ animationDelay: "260ms" }}
          >
            <Editable path="hero.subtitle" as="span" multiline ph="Subtitle" />
          </p>

          <div
            className="fade-up mt-11 flex flex-wrap items-center gap-x-7 gap-y-4"
            style={{ animationDelay: "360ms" }}
          >
            <button
              type="button"
              onClick={() => scrollToId("manifesto")}
              className="group inline-flex items-center gap-3 bg-teal px-7 py-4 font-mono text-[0.75rem] font-medium tracking-[0.14em] text-ink uppercase transition-colors duration-300 hover:bg-fog"
            >
              <Editable path="hero.cta" ph="CTA label" />
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={() => scrollToId("roadmap")}
              className="link-underline font-mono text-[0.75rem] tracking-[0.14em] text-mute uppercase transition-colors duration-300 hover:text-fog"
            >
              <Editable path="hero.secondary" ph="Secondary link" />
            </button>
          </div>
        </div>

        {/* instrument readout */}
        <div className="relative mt-16 md:mt-20">
          <div className="trace pointer-events-none absolute inset-x-0 -top-10 h-20 w-full opacity-45 md:-top-14 md:h-28">
            <svg viewBox="0 0 1200 90" preserveAspectRatio="none" className="h-full w-full">
              <path
                className="trace-line"
                d={TRACE}
                fill="none"
                stroke="#48C9B8"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>

          <ul className="fade-up relative flex flex-wrap gap-x-10 gap-y-3 border-t border-line pt-6" style={{ animationDelay: "520ms" }}>
            {c.hero.status.map((s, i) => (
              <li key={i} className="label flex items-center gap-2.5 text-mute">
                <span
                  className={`inline-block h-1.5 w-1.5 rounded-full ${i === 0 ? "bg-teal" : "bg-mute/50"}`}
                />
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
