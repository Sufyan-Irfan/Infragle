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
  await seed(db);
}

async function seed(db: Client) {
  const projectCount = await db.execute("SELECT COUNT(*) AS n FROM projects");
  const pHave = Number(projectCount.rows[0]?.n ?? 0);

  if (pHave === 0) {
    const projects = [
      {
        slug: "nexora-analytics",
        title: "Nexora Analytics",
        client: "Nexora",
        category: "Web App",
        summary:
          "A SaaS analytics dashboard that turns raw sales data into clear, live insights for growing teams.",
        tags: ["Next.js", "PostgreSQL", "Charts", "Auth"],
        year: "2026",
        gradient: "from-indigo-500 via-violet-500 to-fuchsia-500",
        metric: "3.2x",
        metricLabel: "faster reporting",
      },
      {
        slug: "lumen-store",
        title: "Lumen Store",
        client: "Lumen Living",
        category: "E-Commerce",
        summary:
          "A headless storefront with instant search, smooth checkout and a 40% lift in mobile conversions.",
        tags: ["Next.js", "Stripe", "CMS", "SEO"],
        year: "2025",
        gradient: "from-cyan-400 via-sky-500 to-indigo-500",
        metric: "+40%",
        metricLabel: "mobile sales",
      },
      {
        slug: "trailmate",
        title: "TrailMate",
        client: "TrailMate",
        category: "Mobile App",
        summary:
          "A travel companion app with offline maps, trip planning and community reviews for iOS and Android.",
        tags: ["React Native", "Maps", "Offline", "Push"],
        year: "2026",
        gradient: "from-emerald-400 via-teal-500 to-cyan-500",
        metric: "50k+",
        metricLabel: "downloads",
      },
      {
        slug: "orbit-crm",
        title: "Orbit CRM",
        client: "Orbit Consulting",
        category: "Web App",
        summary:
          "A sales pipeline and client portal that replaced five spreadsheets and cut admin work in half.",
        tags: ["React", "Node.js", "Realtime", "Roles"],
        year: "2025",
        gradient: "from-orange-400 via-rose-500 to-pink-500",
        metric: "-50%",
        metricLabel: "admin hours",
      },
      {
        slug: "apex-studio",
        title: "Apex Studio",
        client: "Apex Architecture",
        category: "Website",
        summary:
          "An award-worthy portfolio site for an architecture studio, with cinematic motion and easy editing.",
        tags: ["Design", "Motion", "CMS", "Core Web Vitals"],
        year: "2026",
        gradient: "from-amber-300 via-orange-500 to-rose-500",
        metric: "99",
        metricLabel: "Lighthouse score",
      },
      {
        slug: "fundflow",
        title: "FundFlow",
        client: "FundFlow",
        category: "Web App",
        summary:
          "A donation platform with recurring giving, transparent reporting and instant payout tracking.",
        tags: ["SaaS", "Payments", "Dashboard", "Security"],
        year: "2025",
        gradient: "from-violet-500 via-purple-500 to-indigo-500",
        metric: "$1.2M",
        metricLabel: "raised for causes",
      },
    ];

    await db.batch(
      projects.map((p, i) => ({
        sql: `INSERT INTO projects (slug, title, client, category, summary, tags, year, gradient, metric, metricLabel, sort)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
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
          i,
        ],
      })),
      "write"
    );
  }

  const testimonialCount = await db.execute("SELECT COUNT(*) AS n FROM testimonials");
  const tHave = Number(testimonialCount.rows[0]?.n ?? 0);

  if (tHave === 0) {
    const testimonials = [
      {
        quote:
          "Infragle rebuilt our platform in six weeks. It is faster, cleaner and our customers noticed right away. Communication was excellent from day one.",
        name: "Sarah Malik",
        role: "Founder, Nexora",
      },
      {
        quote:
          "The team understood our brand better than we did. Our new store looks premium and mobile sales jumped within the first month.",
        name: "Daniel Reyes",
        role: "CEO, Lumen Living",
      },
      {
        quote:
          "Clear timelines, honest advice and a great product. They treated our app like their own and stayed after launch to help us grow.",
        name: "Ayesha Khan",
        role: "Product Lead, TrailMate",
      },
    ];
    await db.batch(
      testimonials.map((t, i) => ({
        sql: "INSERT INTO testimonials (quote, name, role, sort) VALUES (?, ?, ?, ?)",
        args: [t.quote, t.name, t.role, i],
      })),
      "write"
    );
  }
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
    sql: `INSERT INTO inquiries (name, email, company, service, budget, message)
          VALUES (?, ?, ?, ?, ?, ?)`,
    args: [
      input.name,
      input.email,
      input.company || null,
      input.service || null,
      input.budget || null,
      input.message,
    ],
  });
  return Number(result.lastInsertRowid);
}
