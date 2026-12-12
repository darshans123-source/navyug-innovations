import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { scrollToId, type Settings } from "./ui";
import cafeImg from "../assets/projects/venkateshwara-cafe.jpg";
import collegeImg from "../assets/projects/vedantha-college.jpg";
import dheemahiImg from "../assets/projects/dheemahi.jpg";
import logoNavyug from "../assets/logo-navyug-3d.webp";

const MARQUEE = [
  "NAVYUG INNOVATIONS",
  "Dream \u2022 Build \u2022 Grow",
  "Websites for Hotels & Cafes",
  "Schools & Colleges",
  "AI Products",
  "Raichur, Karnataka",
];

/**
 * Ultra white & pink hero with Navyug motion: floating logo badge with
 * spinning orbit rings, drifting pink blobs, shine headline, real
 * client photos (Venkateshwara Cafe storefront first) and a scrolling
 * Navyug marquee strip. Fully responsive — stacks clean on phones.
 */
export function Hero({ settings, projectCount = 0 }: { settings: Settings; projectCount?: number }) {
  const available = settings.availableForProjects !== "false";

  const stats = [
    { value: projectCount > 0 ? `${projectCount}` : "\u2014", label: "Projects delivered" },
    { value: "4", label: "Team members" },
    { value: "Raichur", label: "Karnataka, India" },
  ];

  return (
    <section id="home" className="relative scroll-mt-24 overflow-hidden border-b border-[var(--border)] bg-[linear-gradient(180deg,#fff0f5_0%,#fff7fa_55%,#ffffff_100%)] pb-0 pt-24 sm:pt-32 lg:pt-36">
      {/* drifting pink blobs */}
      <div aria-hidden="true" className="navyug-drift pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-pink-300/40 blur-3xl sm:h-96 sm:w-96" />
      <div aria-hidden="true" className="navyug-drift-slow pointer-events-none absolute -left-28 top-64 h-64 w-64 rounded-full bg-rose-200/50 blur-3xl sm:h-80 sm:w-80" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 pb-12 lg:grid-cols-2 lg:gap-14 lg:pb-16">
          <div className="max-w-xl">
            <div className="flex flex-wrap items-center gap-3">
              {/* Navyug logo in motion */}
              <span className="relative inline-flex h-16 w-16 shrink-0 items-center justify-center sm:h-20 sm:w-20" aria-hidden="true">
                <span className="navyug-orbit absolute inset-0 rounded-full border-2 border-dashed border-pink-400/70" />
                <span className="navyug-orbit-rev absolute inset-1.5 rounded-full border border-pink-300/60" />
                <img
                  src={logoNavyug}
                  alt=""
                  className="navyug-float relative h-11 w-11 rounded-2xl object-cover shadow-[0_12px_28px_rgba(219,39,119,0.35)] ring-2 ring-white sm:h-14 sm:w-14"
                />
              </span>
              {available ? (
                <p className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-white px-3.5 py-1.5 text-[13px] font-semibold text-[var(--dim)] shadow-sm">
                  <span className="pulse-dot h-2 w-2 rounded-full bg-[var(--ok)]" aria-hidden="true" />
                  Available for new projects
                  <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                </p>
              ) : null}
            </div>

            <h1 className="font-display mt-6 text-[2.35rem] font-extrabold leading-[1.08] text-[var(--text)] sm:text-5xl lg:text-[3.4rem]">
              We build websites for{" "}
              <span className="navyug-shine-text">hotels, schools</span> and growing
              businesses.
            </h1>

            <p className="mt-5 text-base leading-relaxed text-[var(--dim)] sm:text-lg">
              {settings.businessName} designs, develops and maintains fast, professional
              websites and AI products — from Raichur, for clients who want to be found
              online and turn visitors into enquiries.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => scrollToId("contact")}
                className="btn-primary inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-base font-bold sm:w-auto"
              >
                Start a Project
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollToId("projects")}
                className="btn-ghost inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-base font-bold text-[var(--text)] sm:w-auto"
              >
                View Our Work
                <ArrowUpRight className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
              </button>
            </div>

            <dl className="mt-10 grid grid-cols-3 divide-x divide-[var(--border)] border-t border-[var(--border)] pt-6">
              {stats.map((stat, i) => (
                <div key={stat.label} className={i === 0 ? "pr-3 sm:pr-4" : "px-3 sm:px-4"}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-display whitespace-nowrap text-xl font-extrabold text-[var(--accent-strong)] sm:text-2xl">{stat.value}</dd>
                  <dd className="mt-0.5 text-[12px] leading-snug text-[var(--dim-2)] sm:text-[13px]">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div aria-label="Recent client work" className="min-w-0">
            <figure className="card-hover overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-white shadow-[0_20px_44px_rgba(190,24,93,0.16)]">
              <div className="overflow-hidden">
                <img
                  src={cafeImg}
                  alt="The real storefront of The Venkateshwara Cafe, Raichur, lit up at dusk — from its live cafe website project"
                  className="navyug-kenburns project-img h-56 w-full object-cover sm:h-72"
                />
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 bg-white px-5 py-3.5">
                <span className="text-sm font-bold text-[var(--text)]">The Venkateshwara Cafe</span>
                <span className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wide text-[var(--ok)]">
                  <span aria-hidden="true" className="pulse-dot h-1.5 w-1.5 rounded-full bg-[var(--ok)]" />
                  Live website
                </span>
              </figcaption>
            </figure>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <figure className="card-hover overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-white">
                <img
                  src={collegeImg}
                  alt="Entrance gate of Vedantha College, Raichur — from its college platform project"
                  className="project-img h-28 w-full object-cover sm:h-40"
                  loading="lazy"
                />
                <figcaption className="bg-white px-4 py-3 text-[13px] font-bold text-[var(--text)]">
                  Vedantha College
                </figcaption>
              </figure>
              <figure className="card-hover overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-white">
                <img
                  src={dheemahiImg}
                  alt="Classroom at Dheemahi Therapy and Schooling Academy, Raichur"
                  className="project-img h-28 w-full object-cover sm:h-40"
                  loading="lazy"
                />
                <figcaption className="bg-white px-4 py-3 text-[13px] font-bold text-[var(--text)]">
                  Dheemahi Academy
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>

      {/* Navyug motion marquee */}
      <div className="navyug-marquee relative overflow-hidden border-t border-pink-200 bg-[linear-gradient(90deg,#be185d,#db2777,#ec4899,#db2777,#be185d)] py-3" aria-hidden="true">
        <div className="navyug-marquee-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {MARQUEE.map((item) => (
                <span key={`${copy}-${item}`} className="flex items-center whitespace-nowrap text-sm font-extrabold uppercase tracking-[0.14em] text-white">
                  <span className="px-5">{item}</span>
                  <Sparkles className="h-4 w-4 shrink-0 text-pink-200" aria-hidden="true" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
