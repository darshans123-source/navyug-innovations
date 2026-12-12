import { useEffect, useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { scrollToId, SocialLinks, type Settings } from "./ui";
import logoNavyug from "../assets/logo-navyug-3d.webp";

const LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "team", label: "Team" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "pricing", label: "Pricing" },
  { id: "contact", label: "Contact" },
] as const;

export function Navbar({ settings }: { settings: Settings }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el != null,
    );
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-38% 0px -55% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const go = (id: string) => {
    setOpen(false);
    scrollToId(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 pt-safe transition-all duration-300 ${
        scrolled ? "shadow-[0_6px_24px_rgba(219,39,119,0.16)]" : ""
      }`}
    >
      <div
        className={`border-b backdrop-blur-xl transition-colors duration-300 ${
          scrolled
            ? "border-[var(--border)] bg-[rgba(255,255,255,0.92)]"
            : "border-transparent bg-[rgba(255,255,255,0.9)]"
        }`}
      >
        <nav
          aria-label="Main navigation"
          className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8"
        >
          <button
            type="button"
            onClick={() => go("home")}
            className="flex min-h-0 items-center gap-2.5 text-left"
            aria-label={`${settings.businessName} — back to top`}
          >
            <img
              src={logoNavyug}
              alt=""
              aria-hidden="true"
              className="navyug-float h-10 w-10 shrink-0 rounded-xl border border-[var(--border-strong)] object-cover shadow-[0_8px_20px_rgba(219,39,119,0.30)] ring-2 ring-pink-100"
            />
            <span className="flex min-w-0 flex-col">
              <span className="font-display truncate text-[15px] font-semibold leading-tight text-[var(--text)] sm:text-base">
                {settings.businessName}
              </span>
              {settings.tagline ? (
                <span className="truncate text-[10px] font-extrabold uppercase tracking-[0.18em] text-[var(--accent)]">
                  {settings.tagline}
                </span>
              ) : null}
            </span>
          </button>

          <div className="hidden items-center gap-1 lg:flex">
            {LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => go(link.id)}
                aria-current={active === link.id ? "true" : undefined}
                className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  active === link.id ? "text-[var(--text)]" : "text-[var(--dim)] hover:text-[var(--text)]"
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-[var(--accent)] transition-transform duration-300 ${
                    active === link.id ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <SocialLinks settings={settings} className="mr-1 hidden md:flex" iconClassName="h-4 w-4" />
            <button
              type="button"
              onClick={() => go("contact")}
              className="btn-primary hidden items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-bold sm:inline-flex"
            >
              Get a Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              className="btn-ghost inline-flex h-10 w-10 items-center justify-center rounded-lg text-[var(--text)] lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </nav>

        {open ? (
          <div className="border-t border-[var(--border)] px-4 pb-5 pt-2 lg:hidden">
            {LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => go(link.id)}
                className={`block w-full rounded-xl px-4 py-3 text-left text-base font-semibold ${
                  active === link.id
                    ? "bg-[var(--accent-soft)] text-[var(--text)]"
                    : "text-[var(--dim)] hover:text-[var(--text)]"
                }`}
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => go("contact")}
              className="btn-primary mt-3 flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold"
            >
              Get a Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <div className="mt-4 flex items-center justify-between px-1">
              <p className="text-[13px] font-semibold text-[var(--dim)]">Follow &amp; connect</p>
              <SocialLinks settings={settings} iconClassName="h-4 w-4" />
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
