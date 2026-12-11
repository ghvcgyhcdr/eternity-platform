import { Editable, Mark, gotoSection, useContent } from "./ui";

const SECTIONS = [
  { id: "manifesto", label: "Mission" },
  { id: "roadmap", label: "Roadmap" },
  { id: "access", label: "Access" },
  { id: "faq", label: "FAQ" },
];

export default function Footer() {
  const { c } = useContent();

  return (
    <footer className="relative overflow-hidden bg-ink">
      <div className="mx-auto max-w-[1400px] px-6 pt-20 pb-12 md:px-10 md:pt-24 lg:px-14">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <span className="flex items-center gap-4">
              <Mark className="h-9 w-9 text-fog" />
              <span className="font-display text-[clamp(1.6rem,3vw,2.1rem)] leading-none font-medium tracking-[0.2em] text-fog">
                {c.org.short}
              </span>
            </span>
            <p className="label mt-5 text-mute/70">
              <Editable path="org.tagline" ph="Tagline" />
            </p>

            {c.links.email && (
              <a
                href={`mailto:${c.links.email}`}
                className="link-underline mt-8 inline-block font-mono text-[0.9375rem] text-fog transition-colors duration-300 hover:text-teal"
              >
                {c.links.email}
              </a>
            )}

            <p className="label mt-4 text-mute/50 tnum">{c.org.domain}</p>
          </div>

          <nav className="lg:col-span-3 lg:col-start-7">
            <p className="label text-mute/50">Sections</p>
            <ul className="mt-5 grid gap-3">
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => gotoSection(s.id)}
                    className="link-underline font-display text-[1.0625rem] text-mute transition-colors duration-300 hover:text-fog"
                  >
                    {s.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="lg:col-span-3 lg:col-start-10">
            <p className="label text-mute/50">Legal</p>
            <ul className="mt-5 grid gap-3">
              <li>
                <a
                  href="#/terms"
                  className="link-underline font-display text-[1.0625rem] text-mute transition-colors duration-300 hover:text-fog"
                >
                  Terms of Service
                </a>
              </li>
              <li>
                <a
                  href="#/privacy"
                  className="link-underline font-display text-[1.0625rem] text-mute transition-colors duration-300 hover:text-fog"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#/refunds"
                  className="link-underline font-display text-[1.0625rem] text-mute transition-colors duration-300 hover:text-fog"
                >
                  Refund &amp; Delivery Policy
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-16 border-t border-line pt-8">
          <p className="max-w-[92ch] text-[0.875rem] leading-relaxed text-mute/80">
            <Editable path="footer.disclaimer" as="span" multiline ph="Legal disclaimer" />
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-8">
          <p className="label text-mute/50">
            <Editable path="footer.rights" ph="Copyright" />
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <span className="label text-mute/35">Independent · Open R&amp;D Initiative</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
