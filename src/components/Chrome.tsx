import { useEffect, useState } from "react";
import { Mark, gotoSection, scrollToId, useContent } from "./ui";
import type { Route } from "./Legal";

const NAV = [
  { id: "manifesto", code: "01", label: "Mission" },
  { id: "roadmap", code: "02", label: "Roadmap" },
  { id: "access", code: "03", label: "Access" },
  { id: "faq", code: "04", label: "FAQ" },
];

export default function Chrome({ route }: { route: Route }) {
  const { c } = useContent();
  const [pct, setPct] = useState(0);
  const [active, setActive] = useState("00");
  const [menu, setMenu] = useState(false);

  /* close the mobile menu when the route changes */
  useEffect(() => setMenu(false), [route]);

  /* scroll progress */
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setPct(h > 0 ? Math.min(100, Math.max(0, (window.scrollY / h) * 100)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [route]);

  /* active section for the specimen rail */
  useEffect(() => {
    if (route !== "home") return;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-rail]"));
    if (!els.length || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.getAttribute("data-rail") || "00");
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [route]);

  return (
    <>
      {/* ---------- fixed left specimen rail (desktop) ---------- */}
      <aside className="fixed top-0 left-0 z-50 hidden h-screen w-[88px] flex-col justify-between border-r border-line bg-ink/85 backdrop-blur-sm lg:flex">
        <button
          type="button"
          onClick={() => {
            if (route === "home") scrollToId("hero");
            else window.location.hash = "#/";
          }}
          aria-label="Back to top"
          className="flex h-14 items-center justify-center border-b border-line text-fog transition-colors duration-300 hover:text-teal"
        >
          <Mark className="h-6 w-6" />
        </button>

        <nav className="flex flex-1 flex-col items-center justify-center gap-9" aria-label="Sections">
          {NAV.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => gotoSection(n.id)}
              className="group flex flex-col items-center gap-3"
              aria-current={active === n.code ? "true" : undefined}
            >
              <span
                className={`label-sm tnum transition-colors duration-300 ${
                  active === n.code ? "text-teal" : "text-mute/45 group-hover:text-fog"
                }`}
              >
                {n.code}
              </span>
              <span
                className={`label [writing-mode:vertical-rl] transition-colors duration-300 ${
                  active === n.code ? "text-fog" : "text-mute/40 group-hover:text-mute"
                }`}
              >
                {n.label}
              </span>
              <span
                className={`h-px w-4 transition-all duration-500 ${
                  active === n.code ? "bg-teal" : "bg-transparent"
                }`}
              />
            </button>
          ))}
        </nav>

        <div className="flex h-28 items-center justify-center border-t border-line">
          <span className="label-sm text-mute/35 [writing-mode:vertical-rl] tnum">
            {c.org.short} · 2026
          </span>
        </div>
      </aside>

      {/* ---------- top bar + progress hairline ---------- */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-ink/85 backdrop-blur-md lg:pl-[88px]">
        <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between gap-3 px-5 sm:gap-6 sm:px-6 md:px-10 lg:px-14">
          <button
            type="button"
            onClick={() => (route === "home" ? scrollToId("hero") : (window.location.hash = "#/"))}
            className="flex items-center gap-3"
          >
            <Mark className="h-6 w-6 text-fog lg:hidden" />
            <span className="font-display text-[0.875rem] font-medium tracking-[0.2em] text-fog sm:text-[0.9375rem] sm:tracking-[0.26em]">
              {c.org.short}
            </span>
            <span className="label-sm hidden text-mute/50 sm:inline">{c.org.domain}</span>
          </button>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
            {NAV.map((n) => (
              <button
                key={n.id}
                type="button"
                onClick={() => gotoSection(n.id)}
                className={`label transition-colors duration-300 hover:text-fog ${
                  active === n.code ? "text-teal" : "text-mute"
                }`}
              >
                {n.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => gotoSection("access")}
              className="label border border-line px-3 py-2 text-mute transition-colors duration-300 hover:border-teal hover:text-teal sm:px-4"
            >
              Access
            </button>

            <button
              type="button"
              onClick={() => setMenu((m) => !m)}
              aria-expanded={menu}
              aria-label="Menu"
              className="flex h-9 w-9 items-center justify-center border border-line text-mute transition-colors duration-300 hover:border-teal hover:text-teal md:hidden"
            >
              <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" aria-hidden="true">
                <path
                  d={menu ? "M3.5 3.5l9 9M12.5 3.5l-9 9" : "M2 4.5h12M2 8h12M2 11.5h12"}
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
              </svg>
            </button>
          </div>
        </div>

        <div className="h-px w-full bg-line">
          <div
            className="h-px bg-teal transition-[width] duration-150 ease-out"
            style={{ width: `${pct}%` }}
            aria-hidden="true"
          />
        </div>

        {/* mobile section menu */}
        {menu && (
          <div className="border-t border-line bg-ink md:hidden">
            <nav className="mx-auto grid max-w-[1400px] grid-cols-2 gap-px bg-line px-0" aria-label="Sections">
              {NAV.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => {
                    setMenu(false);
                    gotoSection(n.id);
                  }}
                  className="flex items-baseline gap-3 bg-ink px-6 py-4 text-left transition-colors duration-300 hover:bg-panel"
                >
                  <span className="label-sm text-teal tnum">{n.code}</span>
                  <span className="font-display text-[1.0625rem] text-fog">{n.label}</span>
                </button>
              ))}
            </nav>

            <div className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-x-6 gap-y-3 px-6 py-4 md:px-10">
              {[
                { href: "#/terms", label: "Terms" },
                { href: "#/privacy", label: "Privacy" },
                { href: "#/refunds", label: "Refunds" },
              ].map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenu(false)}
                  className="label text-mute transition-colors duration-300 hover:text-teal"
                >
                  {l.label}
                </a>
              ))}
              <a
                href={`mailto:${c.links.email}`}
                className="label ml-auto text-mute/60 transition-colors duration-300 hover:text-fog"
              >
                {c.links.email}
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
