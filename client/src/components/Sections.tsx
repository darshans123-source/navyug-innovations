import { useState } from "react";
import {
Building2,
GraduationCap,
ShoppingCart,
PenTool,
Bot,
Wrench,
Check,
X,
ArrowRight,
Target,
Eye,
Compass,
HeartHandshake,
Smartphone,
Shapes,
Gauge,
MousePointerClick,
MessagesSquare,
CalendarCheck2,
LifeBuoy,
Search,
PencilRuler,
Code2,
Rocket,
CodeXml,
ServerCog,
Megaphone,
} from "lucide-react";
import { SERVICES, TECH_GROUPS, WHY_CHOOSE_US, PROCESS_STEPS, TEAM_ROLES } from "../data";
import { Reveal, SectionHeading, type Settings } from "./ui";
import founderDarshanImg from "../assets/founder-darshan.jpg";

// Short, uniform team cards (owner direction, 2026-12-11): Darshan's
// Founder card carries his name and a small round photo — the portrait
// he sent with "Add founder darshan and make this image" — while
// B Kavya, Chethan and Anand stay name-only with a small role icon.
// No big image tiles; every card is name, role and one short line, at
// the same compact height.
const TEAM_ICONS: Record<string, typeof CodeXml> = {
  founder: CodeXml,
  "kavya-founder": Compass,
  "deploy-engineer": ServerCog,
  "digital-marketing": Megaphone,
};

const SERVICE_ICONS = [Building2, GraduationCap, ShoppingCart, PenTool, Bot, Wrench];
const WHY_ICONS = [Smartphone, Shapes, Gauge, MousePointerClick, MessagesSquare, CalendarCheck2, LifeBuoy];
const PROCESS_ICONS = [Search, PencilRuler, Code2, Rocket];

export function About({ settings }: { settings: Settings }) {
  const skills = ["React", "TypeScript", "Tailwind CSS", "Node.js", "Supabase", "AI Integration"];
  return (
    <section id="about" className="relative scroll-mt-24 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About"
          title="Building digital experiences that matter"
        />
        <div className="mt-14 grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="glass-strong rounded-[var(--radius)] p-7 sm:p-8">
              <div className="flex items-center gap-5">
                <span
                  aria-hidden="true"
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#ec4899_0%,#be185d_100%)] text-white shadow-[0_10px_22px_rgba(219,39,119,0.32)]"
                >
                  <CodeXml className="h-7 w-7" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-[var(--text)]">{settings.developerName}</h3>
                  <p className="mt-0.5 text-sm font-medium text-[var(--accent)]">{settings.developerRole}</p>
                  <p className="mt-1 text-sm text-[var(--dim)]">{settings.location}</p>
                </div>
              </div>
              <div className="mt-7">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--dim)]">Skills & Expertise</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {skills.map((s) => (
                    <li key={s} className="rounded-full border border-[var(--border)] bg-[var(--accent-soft)] px-3.5 py-1.5 text-[13px] font-semibold text-[var(--text)]">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              {settings.experienceNote ? (
                <p className="mt-6 border-t border-[var(--border)] pt-5 text-sm leading-relaxed text-[var(--dim)]">
                  {settings.experienceNote}
                </p>
              ) : null}
              <p className="mt-6 border-t border-[var(--border)] pt-5 text-sm leading-relaxed text-[var(--dim)]">
                <span className="font-semibold text-[var(--text)]">The team:</span> a 4-member
                team — small on purpose, so every project gets personal attention from the people
                actually building it. No hand-offs: you talk to the team doing the work. Meet the
                four of them below.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--dim)]">
                Working with schools, startups and businesses to design and build websites and
                applications that are fast, clear and made to grow with you.
              </p>
            </div>
          </Reveal>

          <div className="space-y-5">
            <Reveal delay={80}>
              <p className="text-base leading-relaxed text-[var(--dim)] sm:text-lg">
                I am an independent web developer running a premium digital studio with a
                4-member team. Every project starts with your business problem — not with a
                template. We learn how your customers find you, what they need to do on your
                website, and what success looks like for you, then design and build the simplest,
                strongest solution for exactly that.
              </p>
            </Reveal>
            <div className="grid gap-5 sm:grid-cols-2">
              <Reveal delay={120}>
                <div className="glass card-hover h-full rounded-[var(--radius)] p-6">
                  <Target className="h-6 w-6 text-[var(--accent)]" aria-hidden="true" />
                  <h3 className="font-display mt-3 text-base font-semibold text-[var(--text)]">Our Mission</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">
                    To give every business — from a local school to a growing startup — a website
                    that works as hard as they do: fast, clear and built to bring enquiries.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={180}>
                <div className="glass card-hover h-full rounded-[var(--radius)] p-6">
                  <Eye className="h-6 w-6 text-[var(--accent-2)]" aria-hidden="true" />
                  <h3 className="font-display mt-3 text-base font-semibold text-[var(--text)]">Our Vision</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">
                    A digital presence for every organisation that is as trustworthy online as it
                    is in person — powered by modern technology and honest craft.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={240}>
                <div className="glass card-hover h-full rounded-[var(--radius)] p-6">
                  <Compass className="h-6 w-6 text-[var(--accent)]" aria-hidden="true" />
                  <h3 className="font-display mt-3 text-base font-semibold text-[var(--text)]">Our Approach</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">
                    Understand first, design second, build third. You see the plan and the design
                    before development begins, and you always know the next step.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={300}>
                <div className="glass card-hover h-full rounded-[var(--radius)] p-6">
                  <HeartHandshake className="h-6 w-6 text-[var(--accent-2)]" aria-hidden="true" />
                  <h3 className="font-display mt-3 text-base font-semibold text-[var(--text)]">Why Work With Us</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">
                    You work directly with the developer building your site — clear communication,
                    honest timelines and support that continues after launch.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Team() {
  return (
    <section id="team" className="relative scroll-mt-24 border-t border-[var(--border)] bg-[var(--bg-2)] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Team"
          title="Four people. Every project, end to end."
          intro="A small team on purpose: two founders who lead every project, Chethan who launches and looks after it, and Anand who helps customers find it."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-6">
          {TEAM_ROLES.map((member, i) => {
            const MemberIcon = TEAM_ICONS[member.id] ?? CodeXml;
            return (
              <Reveal key={member.id} delay={i * 100}>
                <article className="glass card-hover flex h-full flex-col rounded-[var(--radius)] p-6">
                  {member.id === "founder" ? (
                    <img
                      src={founderDarshanImg}
                      alt="Darshan, Founder of Navyug Innovations"
                      width={56}
                      height={56}
                      loading="lazy"
                      className="h-14 w-14 shrink-0 rounded-full object-cover shadow-[0_10px_22px_rgba(219,39,119,0.30)] ring-2 ring-[var(--border-strong)]"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#ec4899_0%,#be185d_100%)] text-white shadow-[0_10px_22px_rgba(219,39,119,0.30)]"
                    >
                      <MemberIcon className="h-6 w-6" aria-hidden="true" />
                    </span>
                  )}
                  <h3 className="font-display mt-4 text-2xl font-bold text-[var(--text)]">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm font-bold text-[var(--accent)]">
                    {member.role}
                  </p>
                  <p className="mt-3 min-h-[42px] border-t border-[var(--border)] pt-3 text-sm leading-relaxed text-[var(--dim)]">
                    {member.text}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Services({ onQuote }: { onQuote: (serviceTitle: string) => void }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const openService = SERVICES.find((s) => s.id === openId) ?? null;
  const OpenIcon = openService ? SERVICE_ICONS[SERVICES.indexOf(openService)] ?? Building2 : Building2;

  return (
    <section id="services" className="relative scroll-mt-24 border-t border-[var(--border)] py-20 lg:py-28">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Services"
          title="Everything your business needs to grow online"
          intro="From a first business website to AI-powered applications — planned, designed and built end to end."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = SERVICE_ICONS[i] ?? Building2;
            return (
              <Reveal key={service.id} delay={(i % 3) * 90}>
                <article className="glass card-hover flex h-full flex-col rounded-[var(--radius)] p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="font-display mt-5 text-lg font-semibold text-[var(--text)]">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">{service.description}</p>
                  <ul className="mt-4 space-y-2">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-[var(--dim)]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-2)]" aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex items-center gap-2 pt-6">
                    <button
                      type="button"
                      onClick={() => setOpenId(service.id)}
                      className="btn-ghost rounded-lg px-4 py-2 text-sm font-bold text-[var(--text)]"
                      aria-haspopup="dialog"
                    >
                      Learn More
                    </button>
                    <button
                      type="button"
                      onClick={() => onQuote(service.title)}
                      className="inline-flex items-center gap-1 px-2 py-2 text-sm font-bold text-[var(--accent)] transition-colors hover:text-[var(--accent-strong)]"
                    >
                      Get a Quote
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {openService ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={openService.title}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          onClick={() => setOpenId(null)}
        >
          <div
            className="glass-strong max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-t-[24px] p-7 sm:rounded-[24px] sm:p-9"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
                <OpenIcon className="h-6 w-6" aria-hidden="true" />
              </span>
              <button
                type="button"
                onClick={() => setOpenId(null)}
                aria-label="Close service details"
                className="btn-ghost flex h-10 w-10 items-center justify-center rounded-lg text-[var(--text)]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <h3 className="font-display mt-5 text-2xl font-semibold text-[var(--text)]">{openService.title}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-[var(--dim)]">{openService.details}</p>
            <ul className="mt-5 space-y-2">
              {openService.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-[var(--dim)]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-2)]" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => {
                setOpenId(null);
                onQuote(openService.title);
              }}
              className="btn-primary mt-7 inline-flex w-full items-center justify-center gap-2 rounded-lg px-6 py-3 text-base font-bold"
            >
              Get a Quote for This Service
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}

export function Technologies() {
  return (
    <section id="technologies" className="relative scroll-mt-24 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technology Stack"
          title="Built with modern, proven tools"
          intro="The technologies we use every day to design, build and ship reliable websites and applications."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TECH_GROUPS.map((group, gi) => (
            <Reveal key={group.title} delay={gi * 90}>
              <div className="glass card-hover h-full rounded-[var(--radius)] p-6">
                <h3 className="font-display text-[15px] font-semibold text-[var(--accent)]">
                  {group.title}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-[var(--border)] bg-[var(--accent-soft)] px-3.5 py-2 text-sm font-semibold text-[var(--text)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyChooseUs() {
  return (
    <section id="why-us" className="relative scroll-mt-24 border-t border-[var(--border)] bg-[var(--bg-2)] py-20 lg:py-28">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="A partner, not just a vendor"
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_US.map((item, i) => {
            const Icon = WHY_ICONS[i] ?? Smartphone;
            return (
              <Reveal key={item.title} delay={(i % 3) * 90}>
                <div className="glass card-hover h-full rounded-[var(--radius)] p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display mt-4 text-base font-semibold text-[var(--text)]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">{item.text}</p>
                </div>
              </Reveal>
            );
          })}
          <Reveal delay={180}>
            <div className="flex h-full flex-col justify-center rounded-[var(--radius)] bg-[linear-gradient(150deg,#ec4899_0%,#be185d_55%,#831843_100%)] p-6 shadow-[0_16px_36px_rgba(190,24,93,0.30)]">
              <h3 className="font-display text-lg font-semibold text-[var(--accent-ink)]">Have a project in mind?</h3>
              <p className="mt-2 text-sm font-medium leading-relaxed text-white/90">
                Tell us what you are building — you will get a clear plan, an honest quote and no
                obligation.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="process" className="relative scroll-mt-24 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Working Process"
          title="From idea to launch, in four steps"
        />
        <div className="relative mt-16">
          <div
            aria-hidden="true"
            className="process-line absolute left-[27px] top-0 h-full w-px bg-[var(--border-strong)] lg:left-0 lg:top-[27px] lg:h-px lg:w-full"
          />
          <ol className="grid gap-10 lg:grid-cols-4 lg:gap-6">
            {PROCESS_STEPS.map((step, i) => {
              const Icon = PROCESS_ICONS[i] ?? Search;
              return (
                <li key={step.title} className="relative pl-20 lg:pl-0 lg:pt-20">
                  <Reveal delay={i * 110}>
                    <span className="glass-strong absolute left-0 top-0 flex h-14 w-14 items-center justify-center rounded-2xl text-[var(--accent)] lg:left-0">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
                      Step {i + 1}
                    </p>
                    <h3 className="font-display mt-2 text-lg font-semibold text-[var(--text)]">{step.title}</h3>
                    <p className="mt-2 max-w-xs text-sm leading-relaxed text-[var(--dim)]">{step.text}</p>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
