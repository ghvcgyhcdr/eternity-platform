import { Editable, Reveal, useContent } from "./ui";
import type { Block } from "../content";

export type Route = "home" | "terms" | "privacy" | "refunds";

const META: Record<Exclude<Route, "home">, { title: string; code: string; updated: string }> = {
  terms: { title: "Terms of Service", code: "Legal / 01", updated: "Last updated: 12 February 2026" },
  privacy: { title: "Privacy Policy", code: "Legal / 02", updated: "Last updated: 12 February 2026" },
  refunds: { title: "Refund & Delivery Policy", code: "Legal / 03", updated: "Last updated: 12 February 2026" },
};

export const DOC_TITLES: Record<Route, string> = {
  home: "The Eternity Registry — Longevity Science, Manifesto & Early Access",
  terms: "Terms of Service — The Eternity Registry",
  privacy: "Privacy Policy — The Eternity Registry",
  refunds: "Refund & Delivery Policy — The Eternity Registry",
};

export function parseHash(): Route {
  const h = window.location.hash.replace(/^#/, "");
  if (h.startsWith("/terms")) return "terms";
  if (h.startsWith("/privacy")) return "privacy";
  if (h.startsWith("/refunds")) return "refunds";
  return "home";
}

export default function LegalPage({ kind }: { kind: Exclude<Route, "home"> }) {
  const { c } = useContent();
  const meta = META[kind];
  const blocks: Block[] = c.legal[kind];

  return (
    <article className="border-b border-line">
      <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-10 md:py-24 lg:px-14">
        <a
          href="#/"
          className="label inline-flex items-center gap-2 text-mute transition-colors duration-300 hover:text-teal"
        >
          <span aria-hidden="true">←</span> Back to site
        </a>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-3">
            <div className="flex items-center gap-3">
              <span className="h-px w-7 bg-teal/70" />
              <span className="label text-teal">{meta.code}</span>
            </div>
            <p className="label mt-5 text-mute/60">{meta.updated}</p>
            <p className="label mt-3 text-mute/40 tnum">{c.org.domain}</p>
          </div>

          <div className="lg:col-span-8 lg:col-start-5">
            <h1 className="font-display text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.05] font-medium tracking-[-0.025em] text-fog">
              {meta.title}
            </h1>

            <div className="mt-10 border-t border-line">
              {blocks.map((b, i) => (
                <Reveal key={i} delay={Math.min(i, 6) * 40} className="border-b border-line py-7">
                  {b.h && (
                    <h2 className="font-display text-[1.0625rem] font-medium tracking-[-0.01em] text-fog md:text-[1.2rem]">
                      <Editable path={`legal.${kind}.${i}.h`} ph="Heading" />
                    </h2>
                  )}
                  <p className="mt-3 max-w-[80ch] text-[0.9375rem] leading-[1.75] text-mute md:text-[1rem]">
                    <Editable path={`legal.${kind}.${i}.p`} as="span" multiline ph="Paragraph" />
                  </p>
                </Reveal>
              ))}
            </div>

            <p className="label mt-10 text-mute/50">
              Questions:{" "}
              <a href={`mailto:${c.links.email}`} className="text-teal hover:text-fog">
                {c.links.email}
              </a>
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
