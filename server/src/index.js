import express from "express";
import cors from "cors";
import path from "node:path";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { db } from "./db.js";
import * as content from "./content.js";

const app = express();
const PORT = process.env.PORT || 5000;
const ADMIN_KEY = process.env.ADMIN_KEY || "change-me";

app.use(cors());
app.use(express.json({ limit: "100kb" }));

/* ---------------- Content (read-only) ---------------- */
app.get("/api/health", (_req, res) => res.json({ ok: true }));
app.get("/api/services", (_req, res) => res.json(content.services));
app.get("/api/services/:slug", (req, res) => {
  const s = content.services.find(x => x.slug === req.params.slug);
  s ? res.json(s) : res.status(404).json({ error: "Service not found" });
});
app.get("/api/industries", (_req, res) => res.json(content.industries));
app.get("/api/steps", (_req, res) => res.json(content.steps));
app.get("/api/concepts", (_req, res) => res.json(content.concepts));

// GET /api/posts?category=Machine%20Learning&q=data
app.get("/api/posts", (req, res) => {
  const { category = "All", q = "" } = req.query;
  const term = String(q).toLowerCase().trim();
  const list = content.posts.filter(p =>
    (category === "All" || p.category === category) &&
    (!term || `${p.title} ${p.excerpt} ${p.category}`.toLowerCase().includes(term)));
  res.json({ categories: content.categories, posts: list });
});

/* ---------------- Forms ---------------- */
const isEmail = v => typeof v === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
const text = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");

app.post("/api/contact", async (req, res) => {
  const b = req.body || {};
  // "website" is a hidden honeypot field: real people leave it empty, spam bots fill it in.
  if (b.website) return res.status(201).json({ ok: true });

  const contact = {
    name: text(b.name, 120),
    email: text(b.email, 200).toLowerCase(),
    company: text(b.company, 160),
    role: text(b.role, 120),
    country: text(b.country, 80),
    category: text(b.category, 80),
    budget: text(b.budget, 40),
    date: text(b.date, 20),
    description: text(b.description, 5000),
  };

  const errors = {};
  if (!contact.name) errors.name = "Please enter your name.";
  if (!isEmail(contact.email)) errors.email = "Please enter a valid email.";
  if (!contact.role) errors.role = "Please enter your role.";
  if (!contact.country) errors.country = "Please enter your country.";
  if (!content.services.some(s => s.title === contact.category) && contact.category !== "Not sure yet")
    errors.category = "Please choose a category.";
  if (contact.budget && !content.budgets.includes(contact.budget)) errors.budget = "Please choose a valid range.";
  if (contact.description.length < 10) errors.description = "Please describe your project (at least 10 characters).";
  if (Object.keys(errors).length) return res.status(400).json({ errors });

  const saved = await db.addContact(contact);
  console.log(`New consultation request from ${contact.name} <${contact.email}>`);
  res.status(201).json({ ok: true, id: saved.id });
});

app.post("/api/newsletter", async (req, res) => {
  const email = text(req.body?.email, 200).toLowerCase();
  if (!isEmail(email)) return res.status(400).json({ error: "Please enter a valid email address." });
  const { existed } = await db.addSubscriber(email);
  res.status(existed ? 200 : 201).json({ ok: true, message: existed ? "You're already subscribed." : "Thanks! You're subscribed." });
});

/* ---------------- Admin (needs the x-admin-key header) ---------------- */
app.get("/api/admin/submissions", async (req, res) => {
  if (req.get("x-admin-key") !== ADMIN_KEY) return res.status(401).json({ error: "Wrong admin key." });
  res.json(await db.all());
});

app.use("/api", (_req, res) => res.status(404).json({ error: "Not found" }));

/* ---------------- Production: serve the built React app ---------------- */
const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "client", "dist");
if (existsSync(dist)) {
  app.use(express.static(dist));
  app.get("*", (_req, res) => res.sendFile(path.join(dist, "index.html")));
}

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Something went wrong on the server." });
});

app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
