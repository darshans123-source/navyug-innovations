// Actions for the agency portfolio: site settings, projects, testimonials,
// and the project enquiry inbox. Content is seeded once from the brief and
// the developer's real project history (see seedData.ts); after that, rows
// change only through these actions — never rewritten from code on read.

import { defineAction, z, type ActionsModule, type Ctx } from "@hatch/space-sdk";
import { asc, desc, eq } from "drizzle-orm";
import * as schema from "./schema";
import { ALL_PROJECTS, DEFAULT_SETTINGS } from "./seedData";

const CATEGORIES = ["business", "education", "ecommerce", "webapp", "ai"] as const;

const projectShape = z.object({
  id: z.number(),
  name: z.string(),
  category: z.enum(CATEGORIES),
  description: z.string(),
  stack: z.array(z.string()),
  liveUrl: z.string().nullable(),
  githubUrl: z.string().nullable(),
  featured: z.boolean(),
  sortOrder: z.number(),
});

const testimonialShape = z.object({
  id: z.number(),
  clientName: z.string(),
  company: z.string(),
  feedback: z.string(),
});

const enquiryShape = z.object({
  id: z.number(),
  fullName: z.string(),
  email: z.string(),
  phone: z.string(),
  businessName: z.string().nullable(),
  service: z.string(),
  budget: z.string().nullable(),
  description: z.string(),
  status: z.enum(["new", "read", "archived"]),
  createdAt: z.string(),
});

const siteDataResponse = z.object({
  settings: z.record(z.string(), z.string()),
  projects: z.array(projectShape),
  testimonials: z.array(testimonialShape),
});

type SiteData = z.infer<typeof siteDataResponse>;

async function loadSiteData(ctx: Ctx): Promise<SiteData> {
  const db = ctx.db<typeof schema>();
  const settingRows = await db.select().from(schema.siteSettings);
  const settings: Record<string, string> = { ...DEFAULT_SETTINGS };
  for (const row of settingRows) {
    if (row.key.startsWith("__")) continue; // internal flags (e.g. seed marker)
    settings[row.key] = row.value;
  }

  const projectRows = await db
    .select()
    .from(schema.projects)
    .orderBy(asc(schema.projects.sortOrder), asc(schema.projects.id));
  const testimonialRows = await db
    .select()
    .from(schema.testimonials)
    .orderBy(asc(schema.testimonials.id));

  return {
    settings,
    projects: projectRows.map((p) => ({
      id: p.id,
      name: p.name,
      category: p.category,
      description: p.description,
      stack: p.stack
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      liveUrl: p.liveUrl,
      githubUrl: p.githubUrl,
      featured: p.featured,
      sortOrder: p.sortOrder,
    })),
    testimonials: testimonialRows.map((t) => ({
      id: t.id,
      clientName: t.clientName,
      company: t.company,
      feedback: t.feedback,
    })),
  };
}

const okResponse = z.object({ ok: z.literal(true) });

// ---- Owner PIN gate -------------------------------------------------
// Enquiries carry visitor email/phone, and settings/projects are the
// owner's to edit, so every admin action requires a session token the
// owner gets by entering a PIN they set on first use. The PIN hash and
// session live in internal "__" settings rows, which getSiteData never
// returns. Tokens expire after 12 hours.
const OWNER_PIN_KEY = "__owner_pin";
const OWNER_SESSION_KEY = "__owner_session";
const OWNER_FAILS_KEY = "__owner_fails";

async function getInternal(ctx: Ctx, key: string): Promise<string | null> {
  const db = ctx.db<typeof schema>();
  const rows = await db
    .select()
    .from(schema.siteSettings)
    .where(eq(schema.siteSettings.key, key));
  return rows[0]?.value ?? null;
}

async function setInternal(ctx: Ctx, key: string, value: string) {
  const db = ctx.db<typeof schema>();
  await db
    .insert(schema.siteSettings)
    .values({ key, value })
    .onConflictDoUpdate({ target: schema.siteSettings.key, set: { value } });
}

async function hashPin(pin: string, salt: string): Promise<string> {
  const data = new TextEncoder().encode(`${salt}:${pin}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(digest)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function startOwnerSession(ctx: Ctx): Promise<string> {
  const token = crypto.randomUUID() + crypto.randomUUID();
  const expiry = Date.now() + 12 * 60 * 60 * 1000;
  await setInternal(ctx, OWNER_SESSION_KEY, `${token}|${expiry}`);
  await setInternal(ctx, OWNER_FAILS_KEY, "0");
  return token;
}

async function requireOwner(ctx: Ctx, token: string | undefined) {
  // The platform-verified Space owner (in their own Muse) is always
  // authorized; everyone else needs the PIN session token.
  if (ctx.viewer?.isOwner) return;
  const stored = await getInternal(ctx, OWNER_SESSION_KEY);
  if (!token || !stored) throw new Error("Owner PIN required. Unlock Manage Site Content first.");
  const [storedToken, expiryRaw] = stored.split("|");
  if (token !== storedToken || Date.now() > Number(expiryRaw ?? 0)) {
    throw new Error("Owner session expired. Enter your PIN again.");
  }
}

const ownerTokenField = z.string().max(200).optional();
const pinField = z
  .string()
  .trim()
  .regex(/^\d{4,8}$/, "PIN must be 4 to 8 digits");

export const Actions = {
  getSiteData: defineAction({
    description:
      "Returns the portfolio's site settings, projects, and testimonials for rendering the page.",
    request: z.object({}),
    response: siteDataResponse,
    async handler(ctx): Promise<SiteData> {
      return loadSiteData(ctx);
    },
  }),

  seedSite: defineAction({
    description:
      "Seeds the default settings and the developer's real project list exactly once; later calls change nothing.",
    request: z.object({}),
    response: z.object({ seeded: z.boolean() }),
    async handler(ctx) {
      const db = ctx.db<typeof schema>();
      const existing = await db
        .select()
        .from(schema.siteSettings)
        .where(eq(schema.siteSettings.key, "__seeded"));
      if (existing.length > 0) return { seeded: false };

      for (const [key, value] of Object.entries(DEFAULT_SETTINGS)) {
        await db
          .insert(schema.siteSettings)
          .values({ key, value })
          .onConflictDoNothing();
      }
      for (const p of ALL_PROJECTS) {
        await db.insert(schema.projects).values({
          name: p.name,
          category: p.category,
          description: p.description,
          stack: p.stack,
          liveUrl: p.liveUrl,
          githubUrl: p.githubUrl,
          featured: p.featured,
          sortOrder: p.sortOrder,
        });
      }
      await db
        .insert(schema.siteSettings)
        .values({ key: "__seeded", value: "1" })
        .onConflictDoNothing();
      ctx.invalidateQueries();
      return { seeded: true };
    },
  }),

  applyPinkShowcase: defineAction({
    description:
      "One-time owner-directed cleanup: keeps only the seven finished projects (Dheemahi, Vedantha College, Venkateshwara Cafe, SRK Fashion World, Garuda Hotel, AegisAI, KrishiSmart AI) in his order and deletes every other project row, including Mr Calorie and HOTEL SRK. Guarded by a flag row so it runs exactly once.",
    request: z.object({}),
    response: z.object({ applied: z.boolean(), kept: z.number() }),
    async handler(ctx) {
      const db = ctx.db<typeof schema>();
      const existing = await db
        .select()
        .from(schema.siteSettings)
        .where(eq(schema.siteSettings.key, "__pink_showcase_v1"));
      if (existing.length > 0) return { applied: false, kept: 0 };

      const rows = await db.select().from(schema.projects);
      const keepNames = new Set(ALL_PROJECTS.map((p) => p.name));
      for (const row of rows) {
        if (!keepNames.has(row.name)) {
          await db
            .delete(schema.projects)
            .where(eq(schema.projects.id, row.id));
        }
      }
      // Insert any kept project that is missing and put the seven in
      // the owner's order; existing kept rows keep their owner edits.
      const remaining = await db.select().from(schema.projects);
      const byName = new Map(remaining.map((r) => [r.name, r]));
      for (const p of ALL_PROJECTS) {
        const row = byName.get(p.name);
        if (!row) {
          await db.insert(schema.projects).values({
            name: p.name,
            category: p.category,
            description: p.description,
            stack: p.stack,
            liveUrl: p.liveUrl,
            githubUrl: p.githubUrl,
            featured: p.featured,
            sortOrder: p.sortOrder,
          });
        } else if (row.sortOrder !== p.sortOrder) {
          await db
            .update(schema.projects)
            .set({ sortOrder: p.sortOrder })
            .where(eq(schema.projects.id, row.id));
        }
      }
      await db
        .insert(schema.siteSettings)
        .values({ key: "__pink_showcase_v1", value: "1" })
        .onConflictDoNothing();
      ctx.invalidateQueries();
      return { applied: true, kept: ALL_PROJECTS.length };
    },
  }),

  ownerStatus: defineAction({
    description:
      "Reports whether the owner PIN has been set up yet, so the manage panel can show setup or unlock.",
    request: z.object({}),
    response: z.object({ pinSet: z.boolean(), isOwner: z.boolean() }),
    async handler(ctx) {
      return {
        pinSet: (await getInternal(ctx, OWNER_PIN_KEY)) != null,
        isOwner: ctx.viewer?.isOwner === true,
      };
    },
  }),

  setupOwnerPin: defineAction({
    description:
      "First-time setup, platform-verified owner only: sets the owner PIN that protects enquiries and site editing, and returns a session token. Refuses once a PIN exists.",
    request: z.object({ pin: pinField }),
    response: z.object({ token: z.string() }),
    async handler(ctx, args) {
      // Only the platform-verified Space owner may claim/set the PIN —
      // never the first public visitor.
      if (!ctx.viewer?.isOwner) {
        throw new Error("Only the site owner can set up the owner PIN, from their own Muse.");
      }
      if ((await getInternal(ctx, OWNER_PIN_KEY)) != null) {
        throw new Error("Owner PIN is already set. Unlock with your PIN.");
      }
      const salt = crypto.randomUUID();
      await setInternal(ctx, OWNER_PIN_KEY, `${salt}|${await hashPin(args.pin, salt)}`);
      return { token: await startOwnerSession(ctx) };
    },
  }),

  unlockOwner: defineAction({
    description:
      "Verifies the owner PIN and returns a 12-hour session token for the manage panel; locks for 15 minutes after 5 wrong tries.",
    request: z.object({ pin: pinField }),
    response: z.object({ token: z.string() }),
    async handler(ctx, args) {
      const failsRaw = (await getInternal(ctx, OWNER_FAILS_KEY)) ?? "0";
      const [countRaw, lockRaw] = failsRaw.split("|");
      if (Date.now() < Number(lockRaw ?? 0)) {
        throw new Error("Too many wrong PINs. Try again in 15 minutes.");
      }
      const stored = await getInternal(ctx, OWNER_PIN_KEY);
      if (!stored) throw new Error("Owner PIN is not set up yet.");
      const [salt = "", expected = ""] = stored.split("|");
      if ((await hashPin(args.pin, salt)) !== expected) {
        const count = Number(countRaw ?? 0) + 1;
        const lockUntil = count >= 5 ? Date.now() + 15 * 60 * 1000 : 0;
        await setInternal(ctx, OWNER_FAILS_KEY, `${count >= 5 ? 0 : count}|${lockUntil}`);
        throw new Error("Wrong PIN. Please try again.");
      }
      return { token: await startOwnerSession(ctx) };
    },
  }),

  updateSettings: defineAction({
    description:
      "Saves owner edits to the site settings (business identity, contact details, social links, package prices).",
    request: z.object({
      ownerToken: ownerTokenField,
      settings: z.record(
        z.string().max(60),
        z.string().max(2000),
      ),
    }),
    response: okResponse,
    async handler(ctx, args): Promise<z.infer<typeof okResponse>> {
      await requireOwner(ctx, args.ownerToken);
      const db = ctx.db<typeof schema>();
      const allowed = new Set(Object.keys(DEFAULT_SETTINGS));
      for (const [key, value] of Object.entries(args.settings)) {
        if (!allowed.has(key)) continue;
        await db
          .insert(schema.siteSettings)
          .values({ key, value: value.trim() })
          .onConflictDoUpdate({
            target: schema.siteSettings.key,
            set: { value: value.trim() },
          });
      }
      ctx.invalidateQueries();
      return { ok: true as const };
    },
  }),

  saveProject: defineAction({
    description:
      "Creates a portfolio project, or updates it when an id is given.",
    request: z.object({
      ownerToken: ownerTokenField,
      id: z.number().int().positive().optional(),
      name: z.string().trim().min(1).max(120),
      category: z.enum(CATEGORIES),
      description: z.string().trim().min(1).max(600),
      stack: z.string().trim().min(1).max(300),
      liveUrl: z.string().trim().max(500).optional(),
      githubUrl: z.string().trim().max(500).optional(),
      featured: z.boolean().default(false),
    }),
    response: z.object({ id: z.number() }),
    async handler(ctx, args) {
      await requireOwner(ctx, args.ownerToken);
      const db = ctx.db<typeof schema>();
      const values = {
        name: args.name,
        category: args.category,
        description: args.description,
        stack: args.stack,
        liveUrl: args.liveUrl ? args.liveUrl : null,
        githubUrl: args.githubUrl ? args.githubUrl : null,
        featured: args.featured,
      };
      if (args.id) {
        await db
          .update(schema.projects)
          .set(values)
          .where(eq(schema.projects.id, args.id));
        ctx.invalidateQueries();
        return { id: args.id };
      }
      const maxRow = await db
        .select({ sortOrder: schema.projects.sortOrder })
        .from(schema.projects)
        .orderBy(desc(schema.projects.sortOrder))
        .limit(1);
      const inserted = await db
        .insert(schema.projects)
        .values({ ...values, sortOrder: (maxRow[0]?.sortOrder ?? 0) + 1 })
        .returning({ id: schema.projects.id });
      const row = inserted[0];
      if (!row) throw new Error("Could not save the project. Please try again.");
      ctx.invalidateQueries();
      return { id: row.id };
    },
  }),

  deleteProject: defineAction({
    description: "Deletes one portfolio project by id.",
    request: z.object({ ownerToken: ownerTokenField, id: z.number().int().positive() }),
    response: okResponse,
    async handler(ctx, args): Promise<z.infer<typeof okResponse>> {
      await requireOwner(ctx, args.ownerToken);
      const db = ctx.db<typeof schema>();
      await db
        .delete(schema.projects)
        .where(eq(schema.projects.id, args.id));
      ctx.invalidateQueries();
      return { ok: true as const };
    },
  }),

  saveTestimonial: defineAction({
    description:
      "Creates a client testimonial, or updates it when an id is given.",
    request: z.object({
      ownerToken: ownerTokenField,
      id: z.number().int().positive().optional(),
      clientName: z.string().trim().min(1).max(120),
      company: z.string().trim().min(1).max(160),
      feedback: z.string().trim().min(1).max(1200),
    }),
    response: z.object({ id: z.number() }),
    async handler(ctx, args) {
      await requireOwner(ctx, args.ownerToken);
      const db = ctx.db<typeof schema>();
      const values = {
        clientName: args.clientName,
        company: args.company,
        feedback: args.feedback,
      };
      if (args.id) {
        await db
          .update(schema.testimonials)
          .set(values)
          .where(eq(schema.testimonials.id, args.id));
        ctx.invalidateQueries();
        return { id: args.id };
      }
      const inserted = await db
        .insert(schema.testimonials)
        .values(values)
        .returning({ id: schema.testimonials.id });
      const row = inserted[0];
      if (!row)
        throw new Error("Could not save the testimonial. Please try again.");
      ctx.invalidateQueries();
      return { id: row.id };
    },
  }),

  deleteTestimonial: defineAction({
    description: "Deletes one testimonial by id.",
    request: z.object({ ownerToken: ownerTokenField, id: z.number().int().positive() }),
    response: okResponse,
    async handler(ctx, args): Promise<z.infer<typeof okResponse>> {
      await requireOwner(ctx, args.ownerToken);
      const db = ctx.db<typeof schema>();
      await db
        .delete(schema.testimonials)
        .where(eq(schema.testimonials.id, args.id));
      ctx.invalidateQueries();
      return { ok: true as const };
    },
  }),

  submitEnquiry: defineAction({
    description:
      "Validates and stores a visitor's project enquiry; success is returned only after the row is saved.",
    request: z.object({
      fullName: z.string().trim().min(2).max(120),
      email: z
        .string()
        .trim()
        .max(200)
        .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter a valid email address"),
      phone: z.string().trim().min(7).max(30),
      businessName: z.string().trim().max(160).optional(),
      service: z.string().trim().min(1).max(120),
      budget: z.string().trim().max(120).optional(),
      description: z.string().trim().min(10).max(3000),
      // Honeypot: real visitors never fill this hidden field.
      website: z.string().max(200).optional(),
    }),
    response: z.object({ saved: z.literal(true), id: z.number() }),
    async handler(ctx, args) {
      if (args.website && args.website.trim().length > 0) {
        // Bot submission: report failure honestly rather than fake success.
        throw new Error("This submission could not be accepted.");
      }
      const db = ctx.db<typeof schema>();
      const inserted = await db
        .insert(schema.enquiries)
        .values({
          fullName: args.fullName,
          email: args.email,
          phone: args.phone,
          businessName: args.businessName ? args.businessName : null,
          service: args.service,
          budget: args.budget ? args.budget : null,
          description: args.description,
        })
        .returning({ id: schema.enquiries.id });
      const row = inserted[0];
      if (!row)
        throw new Error("Your enquiry could not be saved. Please try again.");
      ctx.invalidateQueries();
      return { saved: true as const, id: row.id };
    },
  }),

  listEnquiries: defineAction({
    description:
      "Lists stored project enquiries for the owner's inbox, newest first.",
    request: z.object({
      ownerToken: ownerTokenField,
      limit: z.number().int().positive().max(200).default(50),
    }),
    response: z.object({ enquiries: z.array(enquiryShape) }),
    async handler(ctx, args) {
      await requireOwner(ctx, args.ownerToken);
      const db = ctx.db<typeof schema>();
      const rows = await db
        .select()
        .from(schema.enquiries)
        .orderBy(desc(schema.enquiries.id))
        .limit(args.limit);
      return {
        enquiries: rows.map((r) => ({
          id: r.id,
          fullName: r.fullName,
          email: r.email,
          phone: r.phone,
          businessName: r.businessName,
          service: r.service,
          budget: r.budget,
          description: r.description,
          status: r.status,
          createdAt: r.createdAt.toISOString(),
        })),
      };
    },
  }),

  setEnquiryStatus: defineAction({
    description: "Marks an enquiry as new, read, or archived.",
    request: z.object({
      ownerToken: ownerTokenField,
      id: z.number().int().positive(),
      status: z.enum(["new", "read", "archived"]),
    }),
    response: okResponse,
    async handler(ctx, args): Promise<z.infer<typeof okResponse>> {
      await requireOwner(ctx, args.ownerToken);
      const db = ctx.db<typeof schema>();
      await db
        .update(schema.enquiries)
        .set({ status: args.status })
        .where(eq(schema.enquiries.id, args.id));
      ctx.invalidateQueries();
      return { ok: true as const };
    },
  }),

  deleteEnquiry: defineAction({
    description: "Deletes one stored enquiry by id.",
    request: z.object({ ownerToken: ownerTokenField, id: z.number().int().positive() }),
    response: okResponse,
    async handler(ctx, args): Promise<z.infer<typeof okResponse>> {
      await requireOwner(ctx, args.ownerToken);
      const db = ctx.db<typeof schema>();
      await db
        .delete(schema.enquiries)
        .where(eq(schema.enquiries.id, args.id));
      ctx.invalidateQueries();
      return { ok: true as const };
    },
  }),
} satisfies ActionsModule;
