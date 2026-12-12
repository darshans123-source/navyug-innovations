import { ArrowRight, ExternalLink } from "lucide-react";
import { CATEGORY_LABELS } from "../data";
import { Reveal, SectionHeading, GithubIcon, type Project } from "./ui";

import krishismartImg from "../assets/projects/krishismart.jpg";
import aegisImg from "../assets/projects/aegisai.jpg";
import dheemahiImg from "../assets/projects/dheemahi.jpg";
import venkateshwaraImg from "../assets/projects/venkateshwara-cafe.jpg";
import vedanthaImg from "../assets/projects/vedantha-college.jpg";
import garudaImg from "../assets/projects/garuda-hotel.jpg";
import srkFashionImg from "../assets/projects/srk-fashion.jpg";

/**
 * Real project imagery only — no dummy character illustrations.
 * Photographs from the delivered projects themselves (hotel, school,
 * college, cafe, shop) and real screenshots of the live deployed sites
 * (KrishiSmart AI, AegisAI). Matched by project name so
 * owner-added projects fall back to the browser sketch.
 */
const PROJECT_IMAGES: { match: string; src: string; alt: string }[] = [
  { match: "dheemahi", src: dheemahiImg, alt: "Classroom at Dheemahi Therapy and Schooling Academy, Raichur" },
  { match: "vedantha college", src: vedanthaImg, alt: "Entrance gate of Vedantha College, Raichur" },
  { match: "venkateshwara", src: venkateshwaraImg, alt: "The real storefront of The Venkateshwara Cafe, Raichur, lit up at dusk" },
  { match: "srk fashion", src: srkFashionImg, alt: "Shop front of SRK Fashion World and Gift Articles, Raichur" },
  { match: "garuda", src: garudaImg, alt: "Garuda Hotel signboard at night, Raichur — pure veg tiffin and meals" },
  { match: "aegisai", src: aegisImg, alt: "Live AegisAI website — emergency response command centre splash screen" },
  { match: "krishismart", src: krishismartImg, alt: "Live KrishiSmart AI website — smart farming platform home screen over green farmland" },
];

export function projectImage(project: Project): { src: string; alt: string } | null {
  const name = project.name.toLowerCase();
  const found = PROJECT_IMAGES.find((p) => name.includes(p.match));
  return found ? { src: found.src, alt: found.alt } : null;
}

/** Fallback for owner-added projects without an image yet: a tidy
 * clean browser-frame sketch showing the real URL. */
export function ProjectMock({ project, large = false }: { project: Project; large?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`flex flex-col overflow-hidden bg-[var(--bg-2)] ${large ? "h-full min-h-[260px]" : "h-52"}`}
    >
      <div className="flex h-8 shrink-0 items-center gap-1.5 border-b border-[var(--border)] bg-white px-3.5">
        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#f9a8d4]" />
        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#fbcfe8]" />
        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#fdf2f8]" />
        <span className="ml-3 flex h-4.5 min-w-0 flex-1 items-center truncate rounded bg-[var(--accent-soft)] px-2 text-[9px] font-medium text-[var(--dim)]">
          {project.liveUrl ? project.liveUrl.replace("https://", "") : "Delivered project"}
        </span>
      </div>
      <div className={`flex flex-1 flex-col px-5 ${large ? "py-6" : "py-4"}`}>
        <div className="flex items-center justify-between">
          <span className="h-2.5 rounded-sm bg-[var(--accent)]" style={{ width: large ? 74 : 52 }} />
          <span className="flex gap-1.5">
            <span className="h-1.5 w-6 rounded-full bg-[#fbcfe8]" />
            <span className="h-1.5 w-6 rounded-full bg-[#fbcfe8]" />
            <span className="h-1.5 w-6 rounded-full bg-[#fbcfe8]" />
          </span>
        </div>
        <p className={`font-display font-extrabold leading-snug text-[var(--text)] ${large ? "mt-8 text-2xl" : "mt-5 text-lg"}`}>
          {project.name}
        </p>
        <p className="mt-1.5 text-xs font-semibold text-[var(--accent)]">
          {CATEGORY_LABELS[project.category] ?? project.category}
          {project.liveUrl ? " · Live" : ""}
        </p>
        <div className={`mt-auto grid grid-cols-3 gap-2.5 ${large ? "pt-8" : "pt-4"}`}>
          {[0, 1, 2].map((i) => (
            <div key={i} className="space-y-1.5 rounded-md border border-[var(--border)] bg-white p-2">
              <div className="h-1.5 rounded-full bg-[var(--accent)] opacity-80" />
              <div className="h-1.5 w-4/5 rounded-full bg-[#fbcfe8]" />
              <div className="h-1.5 w-3/5 rounded-full bg-[#fdf2f8]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectVisual({ project, large = false }: { project: Project; large?: boolean }) {
  const image = projectImage(project);
  if (!image) return <ProjectMock project={project} large={large} />;
  return (
    <div className={`relative overflow-hidden ${large ? "h-full min-h-[280px]" : "h-52"}`}>
      <img
        src={image.src}
        alt={image.alt}
        loading={large ? "eager" : "lazy"}
        className="project-img absolute inset-0 h-full w-full object-cover"
      />
      <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.08em] text-[var(--accent-strong)] shadow-sm">
        {CATEGORY_LABELS[project.category] ?? project.category}
      </span>
      {project.liveUrl ? (
        <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[var(--ok)] px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.08em] text-white shadow-[0_8px_20px_rgba(31,122,68,0.35)]">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-white" />
          Live
        </span>
      ) : null}
    </div>
  );
}

function ProjectLinks({ project, large = false }: { project: Project; large?: boolean }) {
  const pad = large ? "px-6 py-3" : "px-4 py-2";
  return (
    <div className={`flex flex-wrap gap-2 ${large ? "gap-3" : ""}`}>
      {project.liveUrl ? (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          className={`btn-primary inline-flex items-center gap-1.5 rounded-lg text-sm font-bold ${pad}`}
          aria-label={`Visit the live website of ${project.name}`}
        >
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
          Visit Live Site
        </a>
      ) : null}
      {project.githubUrl ? (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer"
          className={`btn-ghost inline-flex items-center gap-1.5 rounded-lg text-sm font-bold text-[var(--text)] ${pad}`}
          aria-label={`View ${project.name} on GitHub`}
        >
          <GithubIcon className="h-4 w-4" />
          GitHub
        </a>
      ) : null}
      {!project.liveUrl && !project.githubUrl ? (
        <p className="text-sm text-[var(--dim-2)]">Delivered project — demo available on request.</p>
      ) : null}
    </div>
  );
}

function StackChips({ project }: { project: Project }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label={`Technologies used in ${project.name}`}>
      {project.stack.map((tech) => (
        <li
          key={tech}
          className="rounded-full border border-[var(--border)] bg-[var(--accent-soft)] px-2.5 py-1 text-[11px] font-semibold text-[var(--accent-strong)]"
        >
          {tech}
        </li>
      ))}
    </ul>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="glass card-hover flex h-full flex-col overflow-hidden rounded-[var(--radius)]">
      <ProjectVisual project={project} />
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
          {CATEGORY_LABELS[project.category] ?? project.category}
        </p>
        <h3 className="font-display mt-1.5 text-lg font-bold text-[var(--text)]">{project.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--dim)]">{project.description}</p>
        <div className="mt-4">
          <StackChips project={project} />
        </div>
        <div className="mt-5 border-t border-[var(--border)] pt-5">
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}

/**
 * The owner's named showcase, in his order — Dheemahi, Vedantha,
 * Venkateshwara Cafe, SRK Gift, Garuda Hotel, AegisAI and KrishiSmart
 * AI — each with its real photo or live-site screenshot and its real
 * live deploy link where one exists.
 */
const SHOWCASE: { match: string; kicker: string; quoteService: string }[] = [
  { match: "dheemahi", kicker: "Academy website · Live", quoteService: "School and College Websites" },
  { match: "vedantha college", kicker: "College platform · Live", quoteService: "School and College Websites" },
  { match: "venkateshwara", kicker: "Cafe website · Live", quoteService: "Hotel, Restaurant & Business Websites" },
  { match: "srk fashion", kicker: "Gift shop website · Live", quoteService: "Hotel, Restaurant & Business Websites" },
  { match: "garuda", kicker: "Hotel website", quoteService: "Hotel, Restaurant & Business Websites" },
  { match: "aegisai", kicker: "AI product · Live", quoteService: "AI-Powered Applications" },
  { match: "krishismart", kicker: "AI product · Live", quoteService: "AI-Powered Applications" },
];

export function showcaseProjects(projects: Project[]): Project[] {
  return SHOWCASE.map((item) =>
    projects.find((p) => p.name.toLowerCase().includes(item.match)),
  ).filter((p): p is Project => p != null);
}

function LiveShowcase({
  projects,
  onQuote,
}: {
  projects: Project[];
  onQuote: (serviceTitle: string) => void;
}) {
  const tiles = SHOWCASE.map((item) => {
    const project = projects.find((p) => p.name.toLowerCase().includes(item.match));
    return project ? { ...item, project } : null;
  }).filter((t): t is NonNullable<typeof t> => t != null);

  if (tiles.length === 0) return null;

  return (
    <div className="mt-14">
      <Reveal>
        <h3 className="font-display text-2xl font-bold text-[var(--text)] sm:text-3xl">
          Our done work — live and ready to open
        </h3>
        <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-[var(--dim)]">
          Only the websites we have actually finished and deployed are shown here — tap
          Visit Live Site to open them and see the real business, the real menu, the real
          platform. Garuda Hotel's demo is available on request.
        </p>
      </Reveal>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {tiles.map((tile, i) => (
          <Reveal key={tile.project.id} delay={(i % 3) * 80}>
            <article className="glass-strong card-hover flex h-full flex-col overflow-hidden rounded-[var(--radius)]">
              <ProjectVisual project={tile.project} />
              <div className="flex flex-1 flex-col p-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
                  {tile.kicker}
                </p>
                <h4 className="font-display mt-1.5 text-lg font-bold text-[var(--text)]">
                  {tile.project.name}
                </h4>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--dim)]">
                  {tile.project.description}
                </p>
                <div className="mt-4">
                  <StackChips project={tile.project} />
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[var(--border)] pt-5">
                  <ProjectLinks project={tile.project} />
                  <button
                    type="button"
                    onClick={() => onQuote(tile.quoteService)}
                    className="btn-ghost inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-bold text-[var(--text)]"
                    aria-label={`I want a website like ${tile.project.name}`}
                  >
                    I want one like this
                    <ArrowRight className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export function Projects({
  projects,
  onQuote,
}: {
  projects: Project[];
  onQuote: (serviceTitle: string) => void;
}) {
  const showcaseIds = new Set(showcaseProjects(projects).map((p) => p.id));
  // Only finished work is shown: the seven done projects above. Anything
  // the owner adds later through Manage Site Content appears below them.
  const extras = projects.filter((p) => !showcaseIds.has(p.id));

  return (
    <section id="projects" className="relative scroll-mt-24 overflow-hidden border-t border-[var(--border)] bg-[var(--bg-2)] py-16 sm:py-20 lg:py-28">
      <div aria-hidden="true" className="navyug-drift-slow pointer-events-none absolute -left-32 top-24 h-72 w-72 rounded-full bg-pink-300/30 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects we've designed, built and shipped"
          intro="Dheemahi, Vedantha College, Venkateshwara Cafe, SRK Fashion World & Gift Articles, Garuda Hotel, AegisAI and KrishiSmart AI — our finished work, with real photos, real live-site screenshots and live deploy links."
        />

        <LiveShowcase projects={projects} onQuote={onQuote} />

        {extras.length > 0 ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {extras.map((project, i) => (
              <Reveal key={project.id} delay={(i % 3) * 70}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
