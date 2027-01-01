import { createClient, type Client } from "@libsql/client";
import fs from "node:fs";
import path from "node:path";

export type Project = {
  id: number;
  slug: string;
  title: string;
  client: string;
  category: string;
  summary: string;
  tags: string[];
  year: string;
  gradient: string;
  metric: string;
  metricLabel: string;
  image: string;
  sort: number;
};

export type Testimonial = {
  id: number;
  quote: string;
  name: string;
  role: string;
  sort: number;
};

export type InquiryInput = {
  name: string;
  email: string;
  company?: string;
  service?: string;
  budget?: string;
  timeline?: string;
  message: string;
};

const globalForDb = globalThis as unknown as {
  __infragleDb?: Client;
  __infragleReady?: Promise<Client>;
};

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    client TEXT NOT NULL,
    category TEXT NOT NULL,
    summary TEXT NOT NULL,
    tags TEXT NOT NULL DEFAULT '[]',
    year TEXT NOT NULL,
    gradient TEXT NOT NULL,
    metric TEXT NOT NULL,
    metricLabel TEXT NOT NULL,
    image TEXT NOT NULL DEFAULT '',
    sort INTEGER NOT NULL DEFAULT 0
  )`,
  `CREATE TABLE IF NOT EXISTS testimonials (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    quote TEXT NOT NULL,
    name TEXT NOT NULL,
    role TEXT NOT NULL,
    sort INTEGER NOT NULL DEFAULT 2
  )`,
  `CREATE TABLE IF NOT EXISTS inquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    company TEXT,
    service TEXT,
    budget TEXT,
    timeline TEXT,
    message TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
];

function createDb(): Client {
  const url = process.env.TURSO_DATABASE_URL;
  if (url) {
    return createClient({
      url,
      authToken: process.env.TURSO_AUTH_TOKEN,
    });
  }

  // Local development fallback: a SQLite file next to the project.
  const dbPath =
    process.env.DATABASE_PATH || path.join(process.cwd(), "data", "infragle.db");
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  return createClient({ url: `file:${dbPath.replace(/\\/g, "/")}` });
}

async function init(db: Client) {
  for (const sql of SCHEMA) {
    await db.execute(sql);
  }
  // Add columns to tables created before they existed.
  try {
    await db.execute("ALTER TABLE projects ADD COLUMN image TEXT NOT NULL DEFAULT ''");
  } catch {
    // Column already exists.
  }
  try {
    await db.execute("ALTER TABLE inquiries ADD COLUMN timeline TEXT");
  } catch {
    // Column already exists.
  }
  await seed(db);
  // Keep seeded image paths in sync with public/projects/ assets.
  await db.batch(
    [
      { sql: "UPDATE projects SET image = ? WHERE slug = ?", args: ["/projects/Slovent.jpeg", "slovent"] },
      { sql: "UPDATE projects SET image = ? WHERE slug = ?", args: ["/projects/Finventory.jpeg", "finventory"] },
      { sql: "UPDATE projects SET image = ? WHERE slug = ?", args: ["/projects/rmi%20surfaces.jpg", "rmi-surfaces"] },
      { sql: "UPDATE projects SET image = ? WHERE slug = ?", args: ["/projects/Haalchaal%202.jpeg", "haalchaal"] },
    ],
    "write"
  );
}

async function seed(db: Client) {
  const projectCount = await db.execute("SELECT COUNT(*) AS n FROM projects");
  const pHave = Number(projectCount.rows[0]?.n ?? 0);

  if (pHave === 0) {
    const projects = [
      {
        slug: "slovent",
        title: "SLOVENT",
        client: "SLOVENT",
        category: "Web App",
        summary:
          "Space-booking marketplace in Karachi. Hourly booking for studios and venues, a host confirmation flow and an admin dashboard. Live product.",
        tags: ["Hourly booking", "Host confirmation", "Admin dashboard", "Live"],
        year: "",
        gradient: "from-neutral-800 via-neutral-900 to-black",
        metric: "Live",
        metricLabel: "product",
        image: "/projects/Slovent.jpeg",
      },
      {
        slug: "haalchaal",
        title: "HaalChaal",
        client: "HaalChaal",
        category: "AI Product",
        summary:
          "AI voice check-in calls for elderly parents, with updates and alerts to family abroad. Prototype built and demoed.",
        tags: ["AI voice calls", "Family alerts", "Prototype"],
        year: "",
        gradient: "from-orange-700 via-amber-800 to-stone-900",
        metric: "Prototype",
        metricLabel: "demoed",
        image: "",
      },
      {
        slug: "finventory",
        title: "Finventory",
        client: "Finventory",
        category: "Web App",
        summary:
          "Multi-company accounting system with vouchers, ledgers, cash and bank, reports, role-based access and import/export. Deployed and in use.",
        tags: ["Vouchers & ledgers", "Roles & access", "Import / export", "Reports"],
        year: "",
        gradient: "from-stone-700 via-neutral-800 to-zinc-900",
        metric: "In use",
        metricLabel: "deployed",
        image: "/projects/Finventory.jpeg",
      },
      {
        slug: "rmi-surfaces",
        title: "RMI Surfaces",
        client: "RMI Surfaces",
        category: "Website",
        summary:
          "Website for a house construction and renovation company: services, product range such as tiles and materials, showroom hours and more. Fully responsive on every device.",
        tags: ["Responsive", "Services", "Product range", "Showroom info"],
        year: "",
        gradient: "from-amber-300 via-orange-500 to-rose-500",
        metric: "Live",
        metricLabel: "website",
        image: "/projects/rmi%20surfaces.jpg",
      },
    ];

    await db.batch(
      projects.map((p, i) => ({
        sql: `INSERT INTO projects (slug, title, client, category, summary, tags, year, gradient, metric, metricLabel, image, sort)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [
          p.slug,
          p.title,
          p.client,
          p.category,
          p.summary,
          JSON.stringify(p.tags),
          p.year,
          p.gradient,
          p.metric,
          p.metricLabel,
          p.image,
          i,
        ],
      })),
      "write"
    );
  }

  const testimonialCount = await db.execute("SELECT COUNT(*) AS n FROM testimonials");
  const tHave = Number(testimonialCount.rows[0]?.n ?? 0);
  void tHave;
  // Real client reviews are added later. No placeholder reviews are seeded.
}

function getDb(): Promise<Client> {
  if (!globalForDb.__infragleReady) {
    const db = globalForDb.__infragleDb ?? createDb();
    globalForDb.__infragleDb = db;
    globalForDb.__infragleReady = init(db)
      .then(() => db)
      .catch((err) => {
        globalForDb.__infragleReady = undefined;
        throw err;
      });
  }
  return globalForDb.__infragleReady;
}

type ProjectRow = Omit<Project, "tags"> & { tags: string };

export async function getProjects(): Promise<Project[]> {
  const db = await getDb();
  const result = await db.execute("SELECT * FROM projects ORDER BY sort ASC, id ASC");
  const rows = result.rows as unknown as ProjectRow[];
  return rows.map((r) => ({
    id: Number(r.id),
    slug: r.slug,
    title: r.title,
    client: r.client,
    category: r.category,
    summary: r.summary,
    tags: JSON.parse(r.tags) as string[],
    year: r.year,
    gradient: r.gradient,
    metric: r.metric,
    metricLabel: r.metricLabel,
    image: r.image ?? "",
    sort: Number(r.sort),
  }));
}

export async function getTestimonials(): Promise<Testimonial[]> {
  const db = await getDb();
  const result = await db.execute(
    "SELECT id, quote, name, role, sort FROM testimonials ORDER BY sort ASC, id ASC"
  );
  return result.rows.map((r) => ({
    id: Number(r.id),
    quote: r.quote,
    name: r.name,
    role: r.role,
    sort: Number(r.sort),
  })) as unknown as Testimonial[];
}

export async function createInquiry(input: InquiryInput): Promise<number> {
  const db = await getDb();
  const result = await db.execute({
    sql: `INSERT INTO inquiries (name, email, company, service, budget, timeline, message)
          VALUES (?, ?, ?, ?, ?, ?, ?)`,
    args: [
      input.name,
      input.email,
      input.company || null,
      input.service || null,
      input.budget || null,
      input.timeline || null,
      input.message,
    ],
  });
  return Number(result.lastInsertRowid);
}
