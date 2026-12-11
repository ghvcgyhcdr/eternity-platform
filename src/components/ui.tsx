import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ElementType,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from "react";
import clsx from "clsx";
import { getPath, type Content } from "../content";

/* ------------------------------------------------------------------ */
/* Content context — shared site copy                         */
/* ------------------------------------------------------------------ */

type Ctx = {
  c: Content;
  update: (path: string, value: string) => void;
  edit: boolean;
  setEdit: (v: boolean) => void;
};

export const ContentCtx = createContext<Ctx | null>(null);

export function useContent(): Ctx {
  const v = useContext(ContentCtx);
  if (!v) throw new Error("ContentCtx missing");
  return v;
}

/* ------------------------------------------------------------------ */
/* Reveal — instruments settling into place                           */
/* ------------------------------------------------------------------ */

export function Reveal({
  children,
  delay = 0,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: ElementType;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setOn(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={clsx("reveal", on && "is-in", className)}
      style={{ transitionDelay: on ? `${delay}ms` : "0ms" }}
    >
      {children}
    </Tag>
  );
}

/* ------------------------------------------------------------------ */
/* Editable — inline, no-code text editing                            */
/* ------------------------------------------------------------------ */

export function Editable({
  path,
  as: Tag = "span",
  className,
  ph,
  multiline = false,
}: {
  path: string;
  as?: ElementType;
  className?: string;
  ph?: string;
  multiline?: boolean;
}) {
  const { c, update, edit } = useContent();
  const value = getPath(c, path);
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (el.innerText === value) return;
    // write through escaped HTML so line breaks authored with Enter survive a round-trip
    const safe = value
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\n/g, "<br>");
    el.innerHTML = safe || "";
  }, [value, edit]);

  return (
    <Tag
      ref={ref}
      className={clsx("editable", className)}
      contentEditable={edit}
      suppressContentEditableWarning
      spellCheck={edit}
      data-ph={ph}
      onBlur={(e: { currentTarget: HTMLElement }) => {
        if (!edit) return;
        const next = e.currentTarget.innerText.replace(/\u00a0/g, " ").replace(/\s+$/, "");
        if (next !== value) update(path, next);
      }}
      onKeyDown={(e: ReactKeyboardEvent<HTMLElement>) => {
        if (!edit) return;
        if (e.key === "Enter" && !multiline) e.preventDefault();
        if (e.key === "Escape") e.currentTarget.blur();
      }}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Section head — index margin (Swiss plate)                           */
/* ------------------------------------------------------------------ */

export function SectionHead({ code, title, note }: { code: string; title: string; note?: string }) {
  return (
    <Reveal className="grid gap-5 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-3">
        <div className="flex items-center gap-3">
          <span className="h-px w-7 bg-teal/70" />
          <span className="label text-teal">{code}</span>
        </div>
      </div>
      <div className="lg:col-span-9">
        <h2 className="font-display text-[clamp(2rem,4.4vw,3.5rem)] leading-[1.05] font-medium tracking-[-0.025em] text-fog">
          <Editable path={title} />
        </h2>
        {note && <p className="label mt-4 text-mute/70">{note}</p>}
      </div>
    </Reveal>
  );
}

/* ------------------------------------------------------------------ */
/* Mark — exact geometric symbol supplied by the user                  */
/* ------------------------------------------------------------------ */

export function Mark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 772 658" className={className} fill="currentColor" aria-hidden="true">
      <path d="M162 0H285L399 237H289L222 100L122 256L111 278H715L771 399L610 657H486L372 418H483L550 556L661 381L662 375H56L0 257Z" />
    </svg>
  );
}

export function Wordmark({ short = "ETERNITY REGISTRY", tagline }: { short?: string; tagline?: string }) {
  return (
    <span className="flex items-center gap-3">
      <Mark className="h-7 w-7 text-fog" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[0.95rem] font-medium tracking-[0.26em] text-fog">{short}</span>
        {tagline && <span className="label-sm mt-1.5 text-mute/70">{tagline}</span>}
      </span>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

/** Navigate to a home-page section from anywhere (including legal pages). */
export function gotoSection(id: string) {
  const h = window.location.hash;
  const onHome = h === "" || h === "#/" || !h.startsWith("#/");
  if (!onHome) {
    window.location.hash = "#/";
    window.setTimeout(() => scrollToId(id), 140);
  } else {
    scrollToId(id);
  }
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const top = el.getBoundingClientRect().top + window.scrollY - 56;
  window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
}

export function ArrowRight({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" aria-hidden="true">
      <path d="M2 8h11.5M9.5 4 13.5 8l-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
  );
}
