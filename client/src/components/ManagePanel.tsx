import { useEffect, useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
X,
Settings2,
FolderKanban,
Quote,
Inbox,
Trash2,
Pencil,
Plus,
Loader2,
Save,
ExternalLink,
Lock,
LockOpen,
} from "lucide-react";
import { actionFields } from "@hatch/space-sdk/fields" with { type: "macro" };
import type { Actions } from "../../../server/src/actions";
import { api } from "../api";
import { PROJECT_CATEGORIES } from "../data";
import type { Project, Settings, Testimonial } from "./ui";
import { GithubIcon } from "./ui";

const FIELDS = actionFields<typeof Actions>();

type Tab = "settings" | "projects" | "testimonials" | "enquiries";

const SETTING_FIELDS: {
  key: string;
  label: string;
  placeholder: string;
  multiline?: boolean;
}[] = [
  { key: "businessName", label: "Business Name", placeholder: "Navyug Innovations" },
  { key: "developerName", label: "Founder Title (shown on the site)", placeholder: "Founder" },
  { key: "developerRole", label: "Professional Role", placeholder: "Web Developer & Digital Solutions Specialist" },
  { key: "tagline", label: "Tagline", placeholder: "Dream • Build • Grow" },
  { key: "email", label: "Email", placeholder: "you@example.com" },
  { key: "phone", label: "Phone Number", placeholder: "+91 ..." },
  { key: "whatsapp", label: "WhatsApp Number", placeholder: "+91 ... (with country code)" },
  { key: "linkedin", label: "LinkedIn URL", placeholder: "https://www.linkedin.com/in/..." },
  { key: "instagram", label: "Instagram URL", placeholder: "https://www.instagram.com/..." },
  { key: "github", label: "GitHub URL", placeholder: "https://github.com/..." },
  { key: "location", label: "Business Location", placeholder: "City, State, Country" },
  { key: "starterPrice", label: "Starter Package Price (optional)", placeholder: "e.g. From ₹14,999 — leave blank for Custom Quote" },
  { key: "professionalPrice", label: "Professional Package Price (optional)", placeholder: "e.g. From ₹29,999 — leave blank for Custom Quote" },
  { key: "premiumPrice", label: "Premium Package Price (optional)", placeholder: "e.g. From ₹59,999 — leave blank for Custom Quote" },
  { key: "experienceNote", label: "Experience Note (About card)", placeholder: "A short, honest line about your experience — leave blank to hide.", multiline: true },
  { key: "footerBlurb", label: "Footer Description", placeholder: "Short business description shown in the footer.", multiline: true },
];

function SettingsTab({ settings, ownerToken }: { settings: Settings; ownerToken: string }) {
  const queryClient = useQueryClient();
  const [draft, setDraft] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setDraft({ ...settings });
  }, [settings]);

  const save = useMutation({
    mutationFn: async () => await api.updateSettings({ ownerToken, settings: draft }),
    onSuccess: () => {
      setSaved(true);
      setError("");
      queryClient.invalidateQueries({ queryKey: ["site-data"] });
    },
    onError: (e) => setError(e instanceof Error ? e.message : "Could not save settings."),
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSaved(false);
        save.mutate();
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {SETTING_FIELDS.map((field) => (
          <div key={field.key} className={field.multiline ? "sm:col-span-2" : ""}>
            <label htmlFor={`setting-${field.key}`} className="mb-1.5 block text-sm font-semibold text-[var(--text)]">
              {field.label}
            </label>
            {field.multiline ? (
              <textarea
                id={`setting-${field.key}`}
                className="field min-h-20 resize-y"
                maxLength={2000}
                placeholder={field.placeholder}
                value={draft[field.key] ?? ""}
                onChange={(e) => setDraft((d) => ({ ...d, [field.key]: e.target.value }))}
              />
            ) : (
              <input
                id={`setting-${field.key}`}
                className="field"
                maxLength={2000}
                placeholder={field.placeholder}
                value={draft[field.key] ?? ""}
                onChange={(e) => setDraft((d) => ({ ...d, [field.key]: e.target.value }))}
              />
            )}
          </div>
        ))}
        <div>
          <label htmlFor="setting-available" className="mb-1.5 block text-sm font-semibold text-[var(--text)]">
            Availability Status
          </label>
          <select
            id="setting-available"
            className="field"
            value={draft.availableForProjects ?? "true"}
            onChange={(e) => setDraft((d) => ({ ...d, availableForProjects: e.target.value }))}
          >
            <option value="true">Available for Projects (shown in hero)</option>
            <option value="false">Not available (badge hidden)</option>
          </select>
        </div>
      </div>
      {error ? (
        <p role="alert" className="mt-4 text-sm font-medium text-[var(--danger)]">{error}</p>
      ) : null}
      {saved ? (
        <p role="status" className="mt-4 text-sm font-medium text-[var(--ok)]">Settings saved — the page now shows your updates.</p>
      ) : null}
      <button
        type="submit"
        disabled={save.isPending}
        className="btn-primary font-display mt-6 inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-bold text-[var(--text)] disabled:opacity-70"
      >
        {save.isPending ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Save className="h-4 w-4" aria-hidden="true" />}
        Save Settings
      </button>
    </form>
  );
}

function ProjectsTab({ projects, ownerToken }: { projects: Project[]; ownerToken: string }) {
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState<Project | null>(null);
  const [adding, setAdding] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<number | null>(null);
  const [error, setError] = useState("");

  const [name, setName] = useState("");
  const [category, setCategory] = useState<Project["category"]>("business");
  const [description, setDescription] = useState("");
  const [stack, setStack] = useState("");
  const [liveUrl, setLiveUrl] = useState("");
  const [githubUrl, setGithubUrl] = useState("");
  const [featured, setFeatured] = useState(false);

  const startEdit = (p: Project | null) => {
    setError("");
    setConfirmDelete(null);
    if (p) {
      setEditing(p);
      setAdding(false);
      setName(p.name);
      setCategory(p.category);
      setDescription(p.description);
      setStack(p.stack.join(", "));
      setLiveUrl(p.liveUrl ?? "");
      setGithubUrl(p.githubUrl ?? "");
      setFeatured(p.featured);
    } else {
      setEditing(null);
      setAdding(true);
      setName("");
      setCategory("business");
      setDescription("");
      setStack("");
      setLiveUrl("");
      setGithubUrl("");
      setFeatured(false);
    }
  };

  const save = useMutation({
    mutationFn: async () =>
      await api.saveProject({
        ownerToken,
        id: editing?.id,
        name: name.trim(),
        category,
        description: description.trim(),
        stack: stack.trim(),
        liveUrl: liveUrl.trim() || undefined,
        githubUrl: githubUrl.trim() || undefined,
        featured,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["site-data"] });
      setEditing(null);
      setAdding(false);
      setError("");
    },
    onError: (e) => setError(e instanceof Error ? e.message : "Could not save the project."),
  });

  const remove = useMutation({
    mutationFn: async (id: number) => await api.deleteProject({ ownerToken, id }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["site-data"] });
      setConfirmDelete(null);
    },
    onError: (e) => setError(e instanceof Error ? e.message : "Could not delete the project."),
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !description.trim() || !stack.trim()) {
      setError("Name, description and technology stack are required.");
      return;
    }
    save.mutate();
  };

  const showForm = editing != null || adding;

  return (
    <div>
      {!showForm ? (
        <button
          type="button"
          onClick={() => startEdit(null)}
          className="btn-primary font-display inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold text-[var(--text)]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add Project
        </button>
      ) : null}

      {showForm ? (
        <form onSubmit={handleSubmit} className="glass rounded-2xl p-5" aria-label={editing ? `Edit ${editing.name}` : "Add a project"}>
          <h3 className="font-display text-base font-bold text-[var(--text)]">{editing ? `Edit — ${editing.name}` : "New Project"}</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="project-name" className="mb-1.5 block text-sm font-semibold text-[var(--text)]">Project Name *</label>
              <input id="project-name" className="field" {...FIELDS.saveProject.name} value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div>
              <label htmlFor="project-category" className="mb-1.5 block text-sm font-semibold text-[var(--text)]">Category *</label>
              <select
                id="project-category"
                className="field"
                value={category}
                onChange={(e) => setCategory(e.target.value as Project["category"])}
              >
                {PROJECT_CATEGORIES.filter((c) => c.id !== "all").map((c) => (
                  <option key={c.id} value={c.id}>{c.label}</option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="project-description" className="mb-1.5 block text-sm font-semibold text-[var(--text)]">Description *</label>
              <textarea id="project-description" className="field min-h-24 resize-y" {...FIELDS.saveProject.description} value={description} onChange={(e) => setDescription(e.target.value)} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="project-stack" className="mb-1.5 block text-sm font-semibold text-[var(--text)]">Technology Stack * (comma-separated)</label>
              <input id="project-stack" className="field" placeholder="React, TypeScript, Supabase" {...FIELDS.saveProject.stack} value={stack} onChange={(e) => setStack(e.target.value)} />
            </div>
            <div>
              <label htmlFor="project-live" className="mb-1.5 block text-sm font-semibold text-[var(--text)]">Live Demo URL</label>
              <input id="project-live" className="field" placeholder="https://..." {...FIELDS.saveProject.liveUrl} value={liveUrl} onChange={(e) => setLiveUrl(e.target.value)} />
            </div>
            <div>
              <label htmlFor="project-github" className="mb-1.5 block text-sm font-semibold text-[var(--text)]">GitHub URL</label>
              <input id="project-github" className="field" placeholder="https://github.com/..." {...FIELDS.saveProject.githubUrl} value={githubUrl} onChange={(e) => setGithubUrl(e.target.value)} />
            </div>
            <label className="flex min-h-9 cursor-pointer items-center gap-2.5 text-sm font-semibold text-[var(--text)]">
              <input
                type="checkbox"
                className="h-4.5 w-4.5 accent-[#db2777]"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
              />
              Featured project (large showcase)
            </label>
          </div>
          {error ? <p role="alert" className="mt-4 text-sm font-medium text-[var(--danger)]">{error}</p> : null}
          <div className="mt-5 flex flex-wrap gap-2">
            <button type="submit" disabled={save.isPending} className="btn-primary font-display inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold text-[var(--text)] disabled:opacity-70">
              {save.isPending ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Save className="h-4 w-4" aria-hidden="true" />}
              {editing ? "Save Changes" : "Add Project"}
            </button>
            <button type="button" onClick={() => { setEditing(null); setAdding(false); }} className="btn-ghost rounded-lg px-5 py-2.5 text-sm font-bold text-[var(--text)]">
              Cancel
            </button>
          </div>
        </form>
      ) : null}

      <ul className="mt-6 space-y-3">
        {projects.map((p) => (
          <li key={p.id} className="glass flex items-center gap-3 rounded-2xl px-4 py-3.5">
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold text-[var(--text)]">
                {p.name}
                {p.featured ? <span className="ml-2 rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-[11px] font-bold text-[var(--accent)]">Featured</span> : null}
              </p>
              <p className="truncate text-[13px] text-[var(--dim)]">{p.description}</p>
              <p className="mt-1 flex gap-3 text-[12px] text-[var(--dim-2)]">
                {p.liveUrl ? (
                  <a href={p.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-[var(--accent-strong)]">
                    <ExternalLink className="h-3 w-3" aria-hidden="true" /> Live
                  </a>
                ) : null}
                {p.githubUrl ? (
                  <a href={p.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-[var(--accent-strong)]">
                    <GithubIcon className="h-3 w-3" /> GitHub
                  </a>
                ) : null}
              </p>
            </div>
            <button type="button" onClick={() => startEdit(p)} aria-label={`Edit ${p.name}`} className="btn-ghost flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[var(--text)]">
              <Pencil className="h-4 w-4" aria-hidden="true" />
            </button>
            {confirmDelete === p.id ? (
              <button
                type="button"
                onClick={() => remove.mutate(p.id)}
                className="shrink-0 rounded-full bg-[rgba(198,40,40,0.1)] px-3.5 py-2 text-[13px] font-bold text-[#b42318]"
                aria-label={`Confirm delete ${p.name}`}
              >
                Confirm delete
              </button>
            ) : (
              <button type="button" onClick={() => setConfirmDelete(p.id)} aria-label={`Delete ${p.name}`} className="btn-ghost flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[var(--text)]">
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </li>
        ))}
      </ul>
      {!showForm && error ? <p role="alert" className="mt-4 text-sm font-medium text-[var(--danger)]">{error}</p> : null}
    </div>
  );
}

function TestimonialsTab({ testimonials, ownerToken }: { testimonials: Testimonial[]; ownerToken: string }) {
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState<Testimonial | null>(null);
  const [adding, setAdding] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [clientName, setClientName] = useState("");
  const [company, setCompany] = useState("");
  const [feedback, setFeedback] = useState("");

  const startEdit = (t: Testimonial | null) => {
    setError("");
    setConfirmDelete(null);
    if (t) {
      setEditing(t);
      setAdding(false);
      setClientName(t.clientName);
      setCompany(t.company);
      setFeedback(t.feedback);
    } else {
      setEditing(null);
      setAdding(true);
      setClientName("");
      setCompany("");
      setFeedback("");
    }
  };

  const save = useMutation({
    mutationFn: async () =>
      await api.saveTestimonial({
        ownerToken,
        id: editing?.id,
        clientName: clientName.trim(),
        company: company.trim(),
        feedback: feedback.trim(),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["site-data"] });
      setEditing(null);
      setAdding(false);
      setError("");
    },
    onError: (e) => setError(e instanceof Error ? e.message : "Could not save the testimonial."),
  });

  const remove = useMutation({
    mutationFn: async (id: number) => await api.deleteTestimonial({ ownerToken, id }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["site-data"] });
      setConfirmDelete(null);
    },
    onError: (e) => setError(e instanceof Error ? e.message : "Could not delete the testimonial."),
  });

  const showForm = editing != null || adding;

  return (
    <div>
      <p className="text-sm leading-relaxed text-[var(--dim)]">
        Add only genuine feedback from real clients, in their own words. This section stays hidden
        as an honest placeholder until the first real testimonial is added.
      </p>
      {!showForm ? (
        <button
          type="button"
          onClick={() => startEdit(null)}
          className="btn-primary font-display mt-4 inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold text-[var(--text)]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add Testimonial
        </button>
      ) : null}

      {showForm ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!clientName.trim() || !company.trim() || !feedback.trim()) {
              setError("Client name, company and feedback are all required.");
              return;
            }
            save.mutate();
          }}
          className="glass mt-5 rounded-2xl p-5"
          aria-label={editing ? `Edit testimonial from ${editing.clientName}` : "Add a testimonial"}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="testimonial-name" className="mb-1.5 block text-sm font-semibold text-[var(--text)]">Client Name *</label>
              <input id="testimonial-name" className="field" {...FIELDS.saveTestimonial.clientName} value={clientName} onChange={(e) => setClientName(e.target.value)} />
            </div>
            <div>
              <label htmlFor="testimonial-company" className="mb-1.5 block text-sm font-semibold text-[var(--text)]">Company / Organisation *</label>
              <input id="testimonial-company" className="field" {...FIELDS.saveTestimonial.company} value={company} onChange={(e) => setCompany(e.target.value)} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="testimonial-feedback" className="mb-1.5 block text-sm font-semibold text-[var(--text)]">Feedback *</label>
              <textarea id="testimonial-feedback" className="field min-h-24 resize-y" {...FIELDS.saveTestimonial.feedback} value={feedback} onChange={(e) => setFeedback(e.target.value)} />
            </div>
          </div>
          {error ? <p role="alert" className="mt-4 text-sm font-medium text-[var(--danger)]">{error}</p> : null}
          <div className="mt-5 flex flex-wrap gap-2">
            <button type="submit" disabled={save.isPending} className="btn-primary font-display inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold text-[var(--text)] disabled:opacity-70">
              {save.isPending ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Save className="h-4 w-4" aria-hidden="true" />}
              {editing ? "Save Changes" : "Add Testimonial"}
            </button>
            <button type="button" onClick={() => { setEditing(null); setAdding(false); }} className="btn-ghost rounded-lg px-5 py-2.5 text-sm font-bold text-[var(--text)]">
              Cancel
            </button>
          </div>
        </form>
      ) : null}

      <ul className="mt-6 space-y-3">
        {testimonials.map((t) => (
          <li key={t.id} className="glass flex items-center gap-3 rounded-2xl px-4 py-3.5">
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-[var(--text)]">{t.clientName} <span className="font-medium text-[var(--dim)]">· {t.company}</span></p>
              <p className="mt-0.5 line-clamp-2 text-[13px] text-[var(--dim)]">{t.feedback}</p>
            </div>
            <button type="button" onClick={() => startEdit(t)} aria-label={`Edit testimonial from ${t.clientName}`} className="btn-ghost flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[var(--text)]">
              <Pencil className="h-4 w-4" aria-hidden="true" />
            </button>
            {confirmDelete === t.id ? (
              <button type="button" onClick={() => remove.mutate(t.id)} className="shrink-0 rounded-full bg-[rgba(198,40,40,0.1)] px-3.5 py-2 text-[13px] font-bold text-[#b42318]" aria-label={`Confirm delete testimonial from ${t.clientName}`}>
                Confirm delete
              </button>
            ) : (
              <button type="button" onClick={() => setConfirmDelete(t.id)} aria-label={`Delete testimonial from ${t.clientName}`} className="btn-ghost flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[var(--text)]">
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </li>
        ))}
        {testimonials.length === 0 ? (
          <li className="text-sm text-[var(--dim)]">No testimonials yet.</li>
        ) : null}
      </ul>
    </div>
  );
}

function EnquiriesTab({ ownerToken }: { ownerToken: string }) {
  const queryClient = useQueryClient();
  const [confirmDelete, setConfirmDelete] = useState<number | null>(null);
  const [error, setError] = useState("");
  const enquiries = useQuery({
    queryKey: ["enquiries", ownerToken],
    queryFn: () => api.listEnquiries({ ownerToken, limit: 100 }),
  });

  const setStatus = useMutation({
    mutationFn: async (args: { id: number; status: "new" | "read" | "archived" }) =>
      await api.setEnquiryStatus({ ownerToken, ...args }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["enquiries"] }),
    onError: (e) => setError(e instanceof Error ? e.message : "Could not update the enquiry."),
  });

  const remove = useMutation({
    mutationFn: async (id: number) => await api.deleteEnquiry({ ownerToken, id }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["enquiries"] });
      setConfirmDelete(null);
    },
    onError: (e) => setError(e instanceof Error ? e.message : "Could not delete the enquiry."),
  });

  if (enquiries.isPending) {
    return (
      <p className="flex items-center gap-2 text-sm text-[var(--dim)]">
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Loading enquiries…
      </p>
    );
  }
  if (enquiries.error) {
    return <p role="alert" className="text-sm font-medium text-[var(--danger)]">Enquiries could not be loaded. Please reopen this panel.</p>;
  }

  const rows = enquiries.data.enquiries;
  return (
    <div>
      {error ? <p role="alert" className="mb-4 text-sm font-medium text-[var(--danger)]">{error}</p> : null}
      {rows.length === 0 ? (
        <p className="text-sm leading-relaxed text-[var(--dim)]">
          No enquiries yet. When a visitor submits the project enquiry form, it will appear here
          with their contact details and project description.
        </p>
      ) : (
        <ul className="space-y-3">
          {rows.map((enquiry) => (
            <li key={enquiry.id} className="glass rounded-2xl p-5">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-display text-[15px] font-bold text-[var(--text)]">{enquiry.fullName}</p>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    enquiry.status === "new"
                      ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                      : enquiry.status === "read"
                        ? "bg-[var(--accent-soft)] text-[var(--dim)]"
                        : "bg-[var(--accent-soft)] text-[var(--dim-2)]"
                  }`}
                >
                  {enquiry.status === "new" ? "New" : enquiry.status === "read" ? "Read" : "Archived"}
                </span>
                <span className="ml-auto text-xs text-[var(--dim-2)]">
                  {new Date(enquiry.createdAt).toLocaleString(undefined, {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </span>
              </div>
              <p className="mt-1.5 text-sm text-[var(--dim)]">
                {enquiry.service}
                {enquiry.budget ? ` · ${enquiry.budget}` : ""}
                {enquiry.businessName ? ` · ${enquiry.businessName}` : ""}
              </p>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-[var(--dim)]">{enquiry.description}</p>
              <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                <a href={`mailto:${enquiry.email}`} className="font-semibold text-[var(--accent-2)] hover:text-[var(--accent-strong)]">{enquiry.email}</a>
                <a href={`tel:${enquiry.phone.replace(/\s/g, "")}`} className="font-semibold text-[var(--accent-2)] hover:text-[var(--accent-strong)]">{enquiry.phone}</a>
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {enquiry.status !== "read" ? (
                  <button type="button" onClick={() => setStatus.mutate({ id: enquiry.id, status: "read" })} className="btn-ghost rounded-lg px-4 py-2 text-[13px] font-bold text-[var(--text)]">
                    Mark Read
                  </button>
                ) : null}
                {enquiry.status !== "archived" ? (
                  <button type="button" onClick={() => setStatus.mutate({ id: enquiry.id, status: "archived" })} className="btn-ghost rounded-lg px-4 py-2 text-[13px] font-bold text-[var(--text)]">
                    Archive
                  </button>
                ) : (
                  <button type="button" onClick={() => setStatus.mutate({ id: enquiry.id, status: "new" })} className="btn-ghost rounded-lg px-4 py-2 text-[13px] font-bold text-[var(--text)]">
                    Move to Inbox
                  </button>
                )}
                {confirmDelete === enquiry.id ? (
                  <button type="button" onClick={() => remove.mutate(enquiry.id)} className="rounded-full bg-[rgba(198,40,40,0.1)] px-4 py-2 text-[13px] font-bold text-[#b42318]" aria-label={`Confirm delete enquiry from ${enquiry.fullName}`}>
                    Confirm delete
                  </button>
                ) : (
                  <button type="button" onClick={() => setConfirmDelete(enquiry.id)} className="btn-ghost inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-[13px] font-bold text-[var(--text)]" aria-label={`Delete enquiry from ${enquiry.fullName}`}>
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" /> Delete
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}


const OWNER_TOKEN_STORAGE_KEY = "navyug-owner-token";

/** Owner PIN gate: enquiries and editing stay private until the owner
 * unlocks with the PIN they set on first use. The server enforces the
 * session token on every admin action. */
function OwnerGate({ onUnlock }: { onUnlock: (token: string) => void }) {
  const [pin, setPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");
  const [error, setError] = useState("");
  const status = useQuery({
    queryKey: ["owner-status"],
    queryFn: () => api.ownerStatus({}),
  });
  const pinSet = status.data?.pinSet ?? true;
  const isOwner = status.data?.isOwner ?? false;

  const submit = useMutation({
    mutationFn: async () =>
      pinSet ? await api.unlockOwner({ pin }) : await api.setupOwnerPin({ pin }),
    onSuccess: (data) => {
      try {
        sessionStorage.setItem(OWNER_TOKEN_STORAGE_KEY, data.token);
      } catch {
        // Session storage unavailable; token still works for this open.
      }
      onUnlock(data.token);
    },
    onError: (e) => setError(e instanceof Error ? e.message : "Could not unlock. Please try again."),
  });

  if (!status.isPending && !pinSet && !isOwner) {
    return (
      <div className="mx-auto max-w-sm py-10 text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
          <Lock className="h-8 w-8" aria-hidden="true" />
        </span>
        <h3 className="font-display mt-5 text-xl font-bold text-[var(--text)]">Owner area</h3>
        <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">
          This area is for the site owner only. The owner sets up their PIN from their own
          Muse — enquiries and site editing stay private.
        </p>
      </div>
    );
  }

  return (
    <form
      className="mx-auto max-w-sm py-10 text-center"
      onSubmit={(e) => {
        e.preventDefault();
        setError("");
        if (!/^\d{4,8}$/.test(pin)) {
          setError("PIN must be 4 to 8 digits.");
          return;
        }
        if (!pinSet && pin !== confirmPin) {
          setError("PINs do not match. Enter the same PIN twice.");
          return;
        }
        submit.mutate();
      }}
    >
      <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
        <Lock className="h-8 w-8" aria-hidden="true" />
      </span>
      <h3 className="font-display mt-5 text-xl font-bold text-[var(--text)]">
        {pinSet ? "Owner PIN" : "Create your owner PIN"}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">
        {pinSet
          ? "Enquiries and site editing are private. Enter your owner PIN to open Manage Site Content."
          : "First time here: choose a 4–8 digit PIN. It protects your enquiry inbox and site editing — only you should know it."}
      </p>
      <div className="mt-6 space-y-3 text-left">
        <div>
          <label htmlFor="owner-pin" className="mb-1.5 block text-sm font-semibold text-[var(--text)]">
            {pinSet ? "PIN" : "New PIN (4–8 digits)"}
          </label>
          <input
            id="owner-pin"
            type="password"
            inputMode="numeric"
            autoComplete={pinSet ? "current-password" : "new-password"}
            className="field text-center text-lg tracking-[0.4em]"
            maxLength={8}
            value={pin}
            onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
          />
        </div>
        {!pinSet ? (
          <div>
            <label htmlFor="owner-pin-confirm" className="mb-1.5 block text-sm font-semibold text-[var(--text)]">
              Confirm PIN
            </label>
            <input
              id="owner-pin-confirm"
              type="password"
              inputMode="numeric"
              autoComplete="new-password"
              className="field text-center text-lg tracking-[0.4em]"
              maxLength={8}
              value={confirmPin}
              onChange={(e) => setConfirmPin(e.target.value.replace(/\D/g, ""))}
            />
          </div>
        ) : null}
      </div>
      {error ? (
        <p role="alert" className="mt-4 text-sm font-medium text-[var(--danger)]">{error}</p>
      ) : null}
      <button
        type="submit"
        disabled={submit.isPending || status.isPending}
        className="btn-primary font-display mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-base font-bold disabled:opacity-70"
      >
        {submit.isPending ? (
          <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
        ) : (
          <LockOpen className="h-5 w-5" aria-hidden="true" />
        )}
        {pinSet ? "Unlock" : "Set PIN & Open"}
      </button>
    </form>
  );
}

export function ManagePanel({
  open,
  onClose,
  settings,
  projects,
  testimonials,
}: {
  open: boolean;
  onClose: () => void;
  settings: Settings;
  projects: Project[];
  testimonials: Testimonial[];
}) {
  const [tab, setTab] = useState<Tab>("settings");
  const [ownerToken, setOwnerToken] = useState<string>(() => {
    try {
      return sessionStorage.getItem(OWNER_TOKEN_STORAGE_KEY) ?? "";
    } catch {
      return "";
    }
  });
  if (!open) return null;

  const lock = () => {
    try {
      sessionStorage.removeItem(OWNER_TOKEN_STORAGE_KEY);
    } catch {
      // Nothing stored; state below still locks the panel.
    }
    setOwnerToken("");
  };

  const tabs: { id: Tab; label: string; icon: typeof Settings2 }[] = [
    { id: "settings", label: "Settings", icon: Settings2 },
    { id: "projects", label: "Projects", icon: FolderKanban },
    { id: "testimonials", label: "Testimonials", icon: Quote },
    { id: "enquiries", label: "Enquiries", icon: Inbox },
  ];

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Manage site content">
      <div className="flex h-full w-full max-w-2xl flex-col bg-white shadow-2xl sm:border-l sm:border-[var(--border)]">
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-5 py-4 pt-safe sm:px-7">
          <h2 className="font-display text-lg font-bold text-[var(--text)]">Manage Site Content</h2>
          <div className="flex items-center gap-2">
            {ownerToken ? (
              <button type="button" onClick={lock} aria-label="Lock manage panel" className="btn-ghost inline-flex h-10 items-center gap-1.5 rounded-lg px-3.5 text-sm font-bold text-[var(--text)]">
                <Lock className="h-4 w-4" aria-hidden="true" /> Lock
              </button>
            ) : null}
            <button type="button" onClick={onClose} aria-label="Close manage panel" className="btn-ghost flex h-10 w-10 items-center justify-center rounded-lg text-[var(--text)]">
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
        {ownerToken ? (
        <div className="flex gap-2 overflow-x-auto border-b border-[var(--border)] px-5 py-3 sm:px-7" role="tablist" aria-label="Manage sections">
          {tabs.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold transition ${
                  tab === t.id
                    ? "bg-[var(--accent)] font-bold text-[var(--accent-ink)]"
                    : "btn-ghost text-[var(--dim)] hover:text-[var(--accent-strong)]"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {t.label}
              </button>
            );
          })}
        </div>
        ) : null}
        <div className="flex-1 overflow-y-auto px-5 py-6 pb-safe sm:px-7">
          {!ownerToken ? (
            <OwnerGate onUnlock={setOwnerToken} />
          ) : (
            <>
              {tab === "settings" ? <SettingsTab settings={settings} ownerToken={ownerToken} /> : null}
              {tab === "projects" ? <ProjectsTab projects={projects} ownerToken={ownerToken} /> : null}
              {tab === "testimonials" ? <TestimonialsTab testimonials={testimonials} ownerToken={ownerToken} /> : null}
              {tab === "enquiries" ? <EnquiriesTab ownerToken={ownerToken} /> : null}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
