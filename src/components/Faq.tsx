import { useState } from "react";
import { Editable, Reveal, SectionHead, useContent } from "./ui";

export default function Faq() {
  const { c, edit } = useContent();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" data-rail="04" data-label="FAQ" className="border-b border-line bg-panel/40">
      <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32 lg:px-14">
        <SectionHead code={c.faq.code} title="faq.title" note={c.faq.note} />

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          <div className="hidden lg:col-span-3 lg:block">
            <p className="label text-mute/50">
              Accordion
              <br />
              04 entries
            </p>
          </div>

          <div className="border-t border-line lg:col-span-9">
            {c.faq.items.map((_, i) => {
              const isOpen = edit || open === i;
              return (
                <Reveal key={i} delay={i * 70} className="border-b border-line">
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(open === i ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      className="group flex w-full items-start justify-between gap-6 py-6 text-left md:py-7"
                    >
                      <span className="font-display text-[1.0625rem] leading-snug font-medium tracking-[-0.01em] text-fog transition-colors duration-300 group-hover:text-teal md:text-[1.3rem]">
                        <Editable path={`faq.items.${i}.q`} ph="Question" />
                      </span>
                      <span className="relative mt-2 h-3.5 w-3.5 shrink-0 text-teal" aria-hidden="true">
                        <span className="absolute top-1/2 left-0 h-px w-3.5 -translate-y-1/2 bg-current" />
                        <span
                          className={`absolute top-0 left-1/2 h-3.5 w-px -translate-x-1/2 bg-current transition-transform duration-400 ${
                            isOpen ? "scale-y-0" : "scale-y-100"
                          }`}
                        />
                      </span>
                    </button>
                  </h3>

                  <div id={`faq-panel-${i}`} className="acc-panel" data-open={isOpen}>
                    <div>
                      <p className="max-w-[78ch] pr-8 pb-7 text-[0.9375rem] leading-[1.75] text-mute md:text-[1rem]">
                        <Editable path={`faq.items.${i}.a`} as="span" multiline ph="Answer" />
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
