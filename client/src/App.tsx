import { useCallback, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { X, Loader2, AlertCircle } from "lucide-react";
import { api } from "./api";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About, Team, Services, Technologies, WhyChooseUs, Process } from "./components/Sections";
import { Projects } from "./components/Projects";
import { Pricing, Testimonials, Faq } from "./components/PricingFaq";
import { Contact, Footer, type QuoteRequest } from "./components/Contact";
import { ManagePanel } from "./components/ManagePanel";
import { scrollToId, type Settings } from "./components/ui";

const FALLBACK_SETTINGS: Settings = {
  businessName: "Navyug Innovations",
  developerName: "Founder",
  developerRole: "Web Developer & Digital Solutions Specialist",
  tagline: "Dream • Build • Grow",
  email: "",
  phone: "",
  whatsapp: "",
  linkedin: "",
  instagram: "https://www.instagram.com/mr_darshan._18",
  github: "",
  location: "",
  availableForProjects: "true",
  experienceNote: "",
  starterPrice: "",
  professionalPrice: "",
  premiumPrice: "",
  footerBlurb:
    "We design and develop modern websites and intelligent digital solutions that help businesses grow, connect with customers and stand out online.",
};

function LegalModal({
  page,
  settings,
  onClose,
}: {
  page: "privacy" | "terms";
  settings: Settings;
  onClose: () => void;
}) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={page === "privacy" ? "Privacy Policy" : "Terms and Conditions"}
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        className="glass-strong max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-t-[24px] p-7 sm:rounded-[24px] sm:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <h2 className="font-display text-2xl font-semibold text-[var(--text)]">
            {page === "privacy" ? "Privacy Policy" : "Terms and Conditions"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="btn-ghost flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[var(--text)]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        {page === "privacy" ? (
          <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-[var(--dim)]">
            <p>
              <strong className="text-[var(--text)]">What we collect.</strong> When you submit the project
              enquiry form, we store your name, email address, phone number, business name (if
              provided), the service you selected, your estimated budget and your project
              description.
            </p>
            <p>
              <strong className="text-[var(--text)]">Why we collect it.</strong> Your details are used only
              to respond to your enquiry, discuss your project and provide a quote. They are never
              sold or shared with third parties for marketing.
            </p>
            <p>
              <strong className="text-[var(--text)]">How long we keep it.</strong> Enquiries are kept while
              they are relevant to an ongoing or potential project. You can ask for your enquiry to
              be deleted at any time.
            </p>
            <p>
              <strong className="text-[var(--text)]">Your rights.</strong> To see, correct or delete the
              information you submitted, contact {settings.businessName}
              {settings.email ? (
                <>
                  {" "}at{" "}
                  <a href={`mailto:${settings.email}`} className="font-semibold text-[var(--accent)]">
                    {settings.email}
                  </a>
                </>
              ) : (
                " using the contact options on this page"
              )}
              .
            </p>
            <p>
              <strong className="text-[var(--text)]">Cookies.</strong> This website does not use tracking
              cookies or advertising analytics.
            </p>
          </div>
        ) : (
          <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-[var(--dim)]">
            <p>
              <strong className="text-[var(--text)]">Services.</strong> {settings.businessName} provides
              website design, development, AI-powered application and maintenance services. The
              exact scope, timeline and price of every project are agreed in writing before work
              begins.
            </p>
            <p>
              <strong className="text-[var(--text)]">Quotes.</strong> Package descriptions on this website
              are starting points. A quote becomes binding only when both sides confirm it for a
              defined scope of work.
            </p>
            <p>
              <strong className="text-[var(--text)]">Third-party costs.</strong> Domain names, hosting,
              maintenance plans and third-party services (such as payment gateways) are billed by
              their providers and are separate from development charges unless explicitly agreed
              otherwise.
            </p>
            <p>
              <strong className="text-[var(--text)]">Content.</strong> You are responsible for the text,
              images and other content you provide for your website, and for having the rights to
              use it.
            </p>
            <p>
              <strong className="text-[var(--text)]">Portfolio.</strong> Project names and links shown on
              this website describe work genuinely delivered. Testimonials are published only with
              the client&apos;s permission.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export function App() {
  const [legal, setLegal] = useState<"privacy" | "terms" | null>(null);
  const [manageOpen, setManageOpen] = useState(false);
  const [quoteRequest, setQuoteRequest] = useState<QuoteRequest>({ service: "", budget: "", key: 0 });

  const site = useQuery({
    queryKey: ["site-data"],
    queryFn: () => api.getSiteData({}),
  });

  const requestQuote = useCallback((label: string) => {
    setQuoteRequest((prev) => ({ service: label, budget: prev.budget, key: prev.key + 1 }));
    scrollToId("contact");
  }, []);

  const settings = site.data?.settings ?? FALLBACK_SETTINGS;
  const projects = site.data?.projects ?? [];
  const testimonials = site.data?.testimonials ?? [];

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <Navbar settings={settings} />
      <main>
        <Hero settings={settings} projectCount={projects.length} />

        {site.isPending ? (
          <p className="flex items-center justify-center gap-2 py-16 text-sm text-[var(--dim)]" role="status">
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
            Loading portfolio…
          </p>
        ) : site.error ? (
          <div className="mx-auto max-w-xl px-4 py-16 text-center" role="alert">
            <AlertCircle className="mx-auto h-8 w-8 text-[var(--danger)]" aria-hidden="true" />
            <p className="mt-3 text-[15px] text-[var(--dim)]">
              The portfolio content could not be loaded right now. Please reload the page — the
              enquiry form and contact options below will still work once content loads.
            </p>
            <button
              type="button"
              onClick={() => site.refetch()}
              className="btn-primary mt-5 rounded-lg px-6 py-2.5 text-sm font-bold"
            >
              Try Again
            </button>
          </div>
        ) : (
          <>
            <About settings={settings} />
            <Team />
            <Services onQuote={requestQuote} />
            <Projects projects={projects} onQuote={requestQuote} />
            <Technologies />
            <WhyChooseUs />
            <Process />
            <Pricing settings={settings} onQuote={requestQuote} />
            <Testimonials testimonials={testimonials} />
            <Faq />
          </>
        )}

        <Contact settings={settings} quoteRequest={quoteRequest} />
      </main>
      <Footer
        settings={settings}
        onOpenLegal={setLegal}
        onManage={() => setManageOpen(true)}
      />

      {legal ? (
        <LegalModal page={legal} settings={settings} onClose={() => setLegal(null)} />
      ) : null}
      <ManagePanel
        open={manageOpen}
        onClose={() => setManageOpen(false)}
        settings={settings}
        projects={projects}
        testimonials={testimonials}
      />
    </div>
  );
}
