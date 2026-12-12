import { useEffect, useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import {
Mail,
Phone,
MessageCircle,
MapPin,
Send,
Loader2,
CheckCircle2,
AlertCircle,
ArrowUpRight,
} from "lucide-react";
import { actionFields } from "@hatch/space-sdk/fields" with { type: "macro" };
import type { Actions } from "../../../server/src/actions";
import { api } from "../api";
import { SERVICES, BUDGET_OPTIONS } from "../data";
import { Reveal, SectionHeading, scrollToId, GithubIcon, LinkedinIcon, InstagramIcon, WhatsappIcon, SocialLinks, whatsappHrefFor, type Settings } from "./ui";
import logoNavyug from "../assets/logo-navyug-3d.webp";

const FIELDS = actionFields<typeof Actions>();

export type QuoteRequest = { service: string; budget: string; key: number };

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  "Starter Package",
  "Professional Package",
  "Premium Package",
  "Something Else",
];

export function Contact({
  settings,
  quoteRequest,
}: {
  settings: Settings;
  quoteRequest: QuoteRequest;
}) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [service, setService] = useState(SERVICE_OPTIONS[0] ?? "");
  const [budget, setBudget] = useState("");
  const [description, setDescription] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    if (quoteRequest.key === 0) return;
    if (quoteRequest.service) setService(quoteRequest.service);
    if (quoteRequest.budget) setBudget(quoteRequest.budget);
  }, [quoteRequest]);

  const submit = useMutation({
    mutationFn: async () =>
      await api.submitEnquiry({
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        businessName: businessName.trim() || undefined,
        service,
        budget: budget || undefined,
        description: description.trim(),
        website: website || undefined,
      }),
    onSuccess: () => {
      setSent(true);
      setFormError("");
    },
    onError: (error) => {
      setFormError(
        error instanceof Error ? error.message : "Your enquiry could not be sent. Please try again.",
      );
    },
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (fullName.trim().length < 2) next.fullName = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = "Enter a valid email address.";
    if (phone.trim().length < 7) next.phone = "Please enter your phone number.";
    if (!service) next.service = "Please choose a service.";
    if (description.trim().length < 10)
      next.description = "Tell us a little more about your project (at least 10 characters).";
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setFormError("");
    submit.mutate();
  };

  const resetForm = () => {
    setFullName("");
    setEmail("");
    setPhone("");
    setBusinessName("");
    setDescription("");
    setErrors({});
    setSent(false);
  };

  const whatsappHref = whatsappHrefFor(settings);

  const contactRows = [
    settings.email
      ? { icon: Mail, label: "Email", value: settings.email, href: `mailto:${settings.email}` }
      : null,
    settings.phone
      ? { icon: Phone, label: "Phone", value: settings.phone, href: `tel:${settings.phone.replace(/\s/g, "")}` }
      : null,
    whatsappHref
      ? { icon: WhatsappIcon, label: "WhatsApp", value: settings.whatsapp || "Chat with us on WhatsApp", href: whatsappHref }
      : null,
    settings.linkedin
      ? { icon: LinkedinIcon, label: "LinkedIn", value: "Connect on LinkedIn", href: settings.linkedin }
      : null,
    settings.instagram
      ? { icon: InstagramIcon, label: "Instagram", value: "Follow us on Instagram", href: settings.instagram }
      : null,
    settings.github
      ? { icon: GithubIcon, label: "GitHub", value: "See code on GitHub", href: settings.github }
      : null,
    settings.location
      ? { icon: MapPin, label: "Location", value: settings.location, href: null }
      : null,
  ].filter((r): r is NonNullable<typeof r> => r != null);

  const inputError = (key: string) =>
    errors[key] ? (
      <p role="alert" className="mt-1.5 text-[13px] font-medium text-[var(--danger)]">
        {errors[key]}
      </p>
    ) : null;

  return (
    <section id="contact" className="relative scroll-mt-24 border-t border-[var(--border)] py-20 lg:py-28">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Tell me about your project"
          intro="Tell us about your project — every enquiry is saved and answered personally."
        />

        <div className="mt-14 grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <div className="space-y-3.5">
              {contactRows.map((row) => {
                const Icon = row.icon;
                const inner = (
                  <>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-bold uppercase tracking-[0.18em] text-[var(--dim-2)]">
                        {row.label}
                      </span>
                      <span className="block truncate text-[15px] font-semibold text-[var(--text)]">{row.value}</span>
                    </span>
                    {row.href ? (
                      <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-[var(--dim-2)]" aria-hidden="true" />
                    ) : null}
                  </>
                );
                return row.href ? (
                  <a
                    key={row.label}
                    href={row.href}
                    target={row.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="glass card-hover flex items-center gap-4 rounded-xl px-5 py-4"
                    aria-label={`${row.label}: ${row.value}`}
                  >
                    {inner}
                  </a>
                ) : (
                  <div key={row.label} className="glass flex items-center gap-4 rounded-xl px-5 py-4">
                    {inner}
                  </div>
                );
              })}
              {whatsappHref ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#1f7a44] px-5 py-4 text-[15px] font-bold text-white transition hover:brightness-110"
                  aria-label="Start a WhatsApp enquiry"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              ) : null}
              <p className="px-1 pt-2 text-sm leading-relaxed text-[var(--dim)]">
                Prefer email? Send the form and your enquiry lands directly in our project inbox —
                we reply with next steps and a clear plan.
              </p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="glass-strong rounded-[var(--radius)] p-6 sm:p-8">
              {sent ? (
                <div className="py-8 text-center">
                  <CheckCircle2 className="mx-auto h-14 w-14 text-[var(--ok)]" aria-hidden="true" />
                  <h3 className="font-display mt-5 text-2xl font-semibold text-[var(--text)]">Enquiry received</h3>
                  <p className="mx-auto mt-3 max-w-sm text-[15px] leading-relaxed text-[var(--dim)]">
                    Thank you, {fullName.split(" ")[0] || "there"}. Your project enquiry has been
                    saved and we will get back to you at {email}. 
                  </p>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="btn-ghost mt-7 rounded-lg px-6 py-3 text-sm font-bold text-[var(--text)]"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate aria-label="Project enquiry form">
                  <h3 className="font-display text-xl font-semibold text-[var(--text)]">Start your project</h3>
                  <p className="mt-1.5 text-sm text-[var(--dim)]">
                    Fields marked * are required. Your details are stored securely and used only to
                    respond to your enquiry.
                  </p>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="enquiry-name" className="mb-1.5 block text-sm font-semibold text-[var(--text)]">
                        Full Name *
                      </label>
                      <input
                        id="enquiry-name"
                        className="field"
                        placeholder="Your name"
                        autoComplete="name"
                        {...FIELDS.submitEnquiry.fullName}
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                      />
                      {inputError("fullName")}
                    </div>
                    <div>
                      <label htmlFor="enquiry-email" className="mb-1.5 block text-sm font-semibold text-[var(--text)]">
                        Email Address *
                      </label>
                      <input
                        id="enquiry-email"
                        className="field"
                        placeholder="you@example.com"
                        autoComplete="email"
                        {...FIELDS.submitEnquiry.email}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                      {inputError("email")}
                    </div>
                    <div>
                      <label htmlFor="enquiry-phone" className="mb-1.5 block text-sm font-semibold text-[var(--text)]">
                        Phone Number *
                      </label>
                      <input
                        id="enquiry-phone"
                        className="field"
                        placeholder="+91 ..."
                        autoComplete="tel"
                        {...FIELDS.submitEnquiry.phone}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                      {inputError("phone")}
                    </div>
                    <div>
                      <label htmlFor="enquiry-business" className="mb-1.5 block text-sm font-semibold text-[var(--text)]">
                        Business Name
                      </label>
                      <input
                        id="enquiry-business"
                        className="field"
                        placeholder="Your business or school"
                        autoComplete="organization"
                        {...FIELDS.submitEnquiry.businessName}
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                      />
                    </div>
                    <div>
                      <label htmlFor="enquiry-service" className="mb-1.5 block text-sm font-semibold text-[var(--text)]">
                        Service Required *
                      </label>
                      <select
                        id="enquiry-service"
                        className="field"
                        {...FIELDS.submitEnquiry.service}
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                      >
                        {SERVICE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {inputError("service")}
                    </div>
                    <div>
                      <label htmlFor="enquiry-budget" className="mb-1.5 block text-sm font-semibold text-[var(--text)]">
                        Estimated Budget
                      </label>
                      <select
                        id="enquiry-budget"
                        className="field"
                        {...FIELDS.submitEnquiry.budget}
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                      >
                        <option value="">Select a range (optional)</option>
                        {BUDGET_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="enquiry-description" className="mb-1.5 block text-sm font-semibold text-[var(--text)]">
                        Project Description *
                      </label>
                      <textarea
                        id="enquiry-description"
                        className="field min-h-32 resize-y"
                        placeholder="Tell us about your project — what you need, your goals, and any timeline."
                        {...FIELDS.submitEnquiry.description}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                      />
                      {inputError("description")}
                    </div>
                  </div>

                  {/* Honeypot — hidden from people, tempting to bots. */}
                  <div aria-hidden="true" className="absolute h-0 w-0 overflow-hidden opacity-0">
                    <label>
                      Website
                      <input
                        tabIndex={-1}
                        autoComplete="off"
                        {...FIELDS.submitEnquiry.website}
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                      />
                    </label>
                  </div>

                  {formError ? (
                    <p role="alert" className="mt-5 flex items-start gap-2 rounded-xl border border-[rgba(198,40,40,0.35)] bg-[rgba(198,40,40,0.07)] px-4 py-3 text-sm font-medium text-[#b42318]">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      {formError}
                    </p>
                  ) : null}

                  <button
                    type="submit"
                    disabled={submit.isPending}
                    className="btn-primary mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg px-7 py-3.5 text-base font-bold disabled:cursor-wait disabled:opacity-70"
                  >
                    {submit.isPending ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                        Sending Enquiry…
                      </>
                    ) : (
                      <>
                        <Send className="h-5 w-5" aria-hidden="true" />
                        Send Project Enquiry
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Footer({
  settings,
  onOpenLegal,
  onManage,
}: {
  settings: Settings;
  onOpenLegal: (page: "privacy" | "terms") => void;
  onManage: () => void;
}) {
  const year = new Date().getFullYear();
  const navLinks = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "team", label: "Team" },
    { id: "services", label: "Services" },
    { id: "projects", label: "Projects" },
    { id: "pricing", label: "Pricing" },
    { id: "contact", label: "Contact" },
  ];
  return (
    <footer className="relative bg-[linear-gradient(160deg,#571233_0%,#3d0a24_60%,#2b0618_100%)]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.3fr_0.7fr_0.9fr_0.9fr]">
          <div>
            <p className="flex items-center gap-2.5">
              <img
                src={logoNavyug}
                alt=""
                aria-hidden="true"
                className="navyug-float h-10 w-10 shrink-0 rounded-xl border border-pink-300/40 object-cover"
              />
              <span className="flex min-w-0 flex-col">
                <span className="font-display text-base font-semibold leading-tight text-white">{settings.businessName}</span>
                {settings.tagline ? (
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-pink-300/80">
                    {settings.tagline}
                  </span>
                ) : null}
              </span>
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-pink-100/85">{settings.footerBlurb}</p>
            <div className="mt-5 flex items-center gap-2.5">
              <SocialLinks settings={settings} />
              {settings.email ? (
                <a
                  href={`mailto:${settings.email}`}
                  aria-label={`Email ${settings.businessName}`}
                  className="btn-ghost flex h-10 w-10 items-center justify-center rounded-lg text-[var(--plum)]"
                >
                  <Mail className="h-4.5 w-4.5" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <h3 className="font-display text-[15px] font-semibold text-white">Explore</h3>
            <ul className="mt-4 space-y-1">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollToId(link.id)}
                    className="py-1.5 text-sm text-pink-100/85 transition-colors hover:text-white"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer services">
            <h3 className="font-display text-[15px] font-semibold text-white">Services</h3>
            <ul className="mt-4 space-y-1">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => scrollToId("services")}
                    className="py-1.5 text-left text-sm text-pink-100/85 transition-colors hover:text-white"
                  >
                    {s.title}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-display text-[15px] font-semibold text-white">Get In Touch</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-pink-100/85">
              {settings.email ? (
                <li>
                  <a href={`mailto:${settings.email}`} className="transition-colors hover:text-white">
                    {settings.email}
                  </a>
                </li>
              ) : null}
              {settings.phone ? <li>{settings.phone}</li> : null}
              {settings.location ? <li>{settings.location}</li> : null}
            </ul>
            <div className="mt-5 flex flex-col items-start gap-1">
              <button
                type="button"
                onClick={() => onOpenLegal("privacy")}
                className="py-1.5 text-sm text-pink-100/85 transition-colors hover:text-white"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal("terms")}
                className="py-1.5 text-sm text-pink-100/85 transition-colors hover:text-white"
              >
                Terms and Conditions
              </button>
              <button
                type="button"
                onClick={onManage}
                className="py-1.5 text-sm text-pink-300/80 transition-colors hover:text-white"
              >
                Manage Site Content
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-[13px] text-pink-300/80 sm:flex-row">
          <p>
            © {year} {settings.businessName}. All rights reserved.
          </p>
          <p>
            Designed & developed by the Founders &amp; team · {settings.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
