import { useState } from "react";
import { Check, ChevronDown, ArrowRight, Quote, Info } from "lucide-react";
import { PRICING_TIERS, FAQS } from "../data";
import { Reveal, SectionHeading, initialsOf, type Settings, type Testimonial } from "./ui";

export function Pricing({
  settings,
  onQuote,
}: {
  settings: Settings;
  onQuote: (packageName: string) => void;
}) {
  return (
    <section id="pricing" className="relative scroll-mt-24 border-t border-[var(--border)] bg-[var(--bg-2)] py-20 lg:py-28">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Pricing"
          title="Packages built around your goals"
          intro="Every project is quoted individually after a short discovery conversation — choose a starting point, and we tailor the rest."
        />
        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {PRICING_TIERS.map((tier, i) => {
            const price = settings[tier.priceKey]?.trim();
            return (
              <Reveal key={tier.id} delay={i * 100}>
                <article
                  className={`relative flex h-full flex-col rounded-[var(--radius)] p-7 sm:p-8 ${
                    tier.highlighted
                      ? "glass-strong ring-1 ring-[var(--accent)]"
                      : "glass card-hover"
                  }`}
                >
                  {tier.highlighted ? (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[var(--accent)] px-4 py-1.5 text-xs font-bold text-[var(--accent-ink)]">
                      Most Popular
                    </span>
                  ) : null}
                  <h3 className="font-display text-lg font-semibold text-[var(--text)]">
                    {tier.name}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--dim)]">{tier.audience}</p>
                  <p className="font-display mt-6 text-[26px] font-semibold leading-tight text-[var(--text)]">
                    {price ? price : "Custom Quote"}
                  </p>
                  <p className="mt-1 text-[13px] text-[var(--dim-2)]">
                    {price ? "Final quote confirmed after discovery." : "Priced after a short discovery call."}
                  </p>
                  <ul className="mt-6 flex-1 space-y-2.5">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-[var(--dim)]">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)]">
                          <Check className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => onQuote(`${tier.name} Package`)}
                    className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold ${
                      tier.highlighted ? "btn-primary" : "btn-ghost text-[var(--text)]"
                    }`}
                  >
                    Request Custom Quote
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </article>
              </Reveal>
            );
          })}
        </div>
        <Reveal delay={120}>
          <p className="mx-auto mt-9 flex max-w-2xl items-start justify-center gap-2 text-center text-sm leading-relaxed text-[var(--dim)]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
            Hosting, domain, maintenance and third-party service charges may be separate and are
            always confirmed with you before any commitment.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <section id="testimonials" className="relative scroll-mt-24 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="What clients say about the work"
        />
        {testimonials.length > 0 ? (
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.id} delay={(i % 3) * 90}>
                <figure className="glass card-hover flex h-full flex-col rounded-[var(--radius)] p-7">
                  <Quote className="h-7 w-7 text-[var(--accent)]" aria-hidden="true" />
                  <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-[var(--dim)]">
                    {t.feedback}
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-[var(--border)] pt-5">
                    <span
                      aria-hidden="true"
                      className="font-display flex h-11 w-11 items-center justify-center rounded-full bg-[var(--accent)] text-sm font-bold text-[var(--accent-ink)]"
                    >
                      {initialsOf(t.clientName)}
                    </span>
                    <span>
                      <span className="block text-sm font-bold text-[var(--text)]">{t.clientName}</span>
                      <span className="block text-[13px] text-[var(--dim)]">{t.company}</span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal>
            <div className="glass mx-auto mt-14 max-w-xl rounded-[var(--radius)] px-7 py-10 text-center">
              <Quote className="mx-auto h-8 w-8 text-[var(--accent)]" aria-hidden="true" />
              <p className="mt-4 text-[15px] leading-relaxed text-[var(--dim)]">
                Client testimonials will appear here as projects complete and clients share their
                feedback. We would rather show you our work than invent praise — explore the
                projects above, or start a conversation and judge for yourself.
              </p>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return (
    <section id="faq" className="relative scroll-mt-24 border-t border-[var(--border)] bg-[var(--bg-2)] py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions people usually ask"
        />
        <div className="mt-12 space-y-3.5">
          {FAQS.map((faq, i) => {
            const open = openIndex === i;
            return (
              <Reveal key={faq.q} delay={i * 50}>
                <div className={`glass overflow-hidden rounded-xl transition-colors ${open ? "border-[var(--accent)]" : ""}`}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(open ? null : i)}
                    aria-expanded={open}
                    aria-controls={`faq-panel-${i}`}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4.5 text-left"
                  >
                    <span className="font-display text-[15px] font-semibold text-[var(--text)] sm:text-base">{faq.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[var(--accent)] transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    className={`grid transition-all duration-300 ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-5 text-sm leading-relaxed text-[var(--dim)]">{faq.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
