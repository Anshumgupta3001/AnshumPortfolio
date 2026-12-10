// Builds public/Anshum-Gupta-Resume.pdf (run with: npm run resume).
// Contact details and education come straight from src/data/content.js; the
// rest of the résumé copy lives in this file.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import PDFDocument from "pdfkit";
import { CONTACT, EDUCATION, UPWORK_URL } from "../src/data/content.js";

const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public", "Anshum-Gupta-Resume.pdf");

const INK = "#14110F";
const ORANGE = "#FF5A1F";
const ORANGE_TEXT = "#B93A0B";
const GREY = "#5C554E";
const REGULAR = "Helvetica";
const BOLD = "Helvetica-Bold";
const MARGIN = 40;
const BODY = 9.5;
const SMALL = 8.5;
const LINE_GAP = 2;
const MAX_PAGES = 2;

const NAME = "Anshum Gupta";
const TITLE = "Senior AI & Full Stack Engineer";
const LOCATION = "Delhi, India";

const SUMMARY =
  "Senior AI & Full Stack Engineer with 4+ years of experience and 4+ startups built and shipped. I train and fine-tune AI models, build RAG pipelines and AI agents, develop scalable MERN platforms, and deploy production apps on AWS — end to end.";

const SKILLS = [
  ["AI & LLM", "OpenAI API, GPT Models, LLM Fine-tuning, Model Training, Embeddings, RAG, Vector Databases, AI Agents, Prompt Engineering, Web Scraping"],
  ["Full Stack", "MongoDB, Express, React, Node.js, Next.js, JavaScript, Python, React Native, Expo, Tailwind CSS, Three.js, REST APIs, Webhooks, Job Queues"],
  ["Cloud & DevOps", "AWS EC2, Docker, Nginx, Linux, CI/CD, Cloudflare, SSL, DNS"],
  ["Databases", "MongoDB, SQL, Vector DBs"],
  ["Security", "JWT, OAuth, RBAC, SSL, Secure Webhooks"],
  ["Integrations", "HubSpot, Apollo, Gmail API, Razorpay"],
  ["E-commerce", "Shopify Apps, Shopify Functions, Liquid, Admin API"],
];

const EXPERIENCE = [
  {
    role: "Senior AI & Full Stack Engineer",
    company: "Twisty Studios LLC",
    dates: "Mar 2026 – Present",
    location: "Gurugram, India · Hybrid",
    bullets: [
      "Lead development of AI products, MERN platforms and cloud infrastructure for clients and in-house products",
      "Train and fine-tune AI models on custom datasets; build RAG pipelines with vector databases and AI automations with OpenAI APIs",
      "Built a ChatGPT Ads product feed sync tool (Next.js, SFTP)",
      "Built Glooin, a screen recording and async video platform (a Loom alternative), plus screen-recording bug reporting and video review apps",
      "Built a real-time 3D product personalizer and live metal-price dashboards",
      "Host and deploy 10+ apps on AWS EC2 with Docker, Nginx, Cloudflare and SSL",
      "Built Shopify apps, including Bug Recorder on the Shopify App Store",
    ],
  },
  {
    role: "Full Stack & AI Developer",
    company: "GTMVantage",
    dates: "Apr 2025 – Mar 2026",
    location: "Delhi, India · Hybrid",
    bullets: [
      "Core team member on an AI platform for hyper-personalized outbound and go-to-market intelligence",
      "Built LLM features with OpenAI GPT models for personalized outreach at scale; fine-tuned LLMs on sales data",
      "Built RAG pipelines with vector databases and AI agents for prospect research, writing and follow-ups",
      "Built lead enrichment, web scraping and email automation with sequences and deliverability handling",
      "Integrated HubSpot, Apollo and the Gmail API; built job queues for large-scale AI generation",
      "Set up Razorpay subscription billing; deployed on AWS with Docker and CI/CD",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "DNS GROUP",
    dates: "Apr 2024 – Apr 2025",
    location: "Delhi, India · On-site",
    bullets: [
      "Built Besto, a complete ERP covering finance, HR and operations, from scratch",
      "Developed 40+ reusable modular components; optimized SQL and database design for a 30% performance gain",
      "Implemented RBAC, multi-level approval workflows and dashboards with PDF/Excel export",
      "Mentored interns through code reviews and task planning",
    ],
  },
  {
    role: "Full Stack Developer Intern",
    company: "All Friends Studio",
    dates: "Oct 2023 – Apr 2024",
    location: "Gurugram, India",
    bullets: ["Built frontend and backend features for client web applications using the MERN stack"],
  },
  {
    role: "Frontend Developer Intern",
    company: "Cosmic Technology Inc",
    dates: "Feb 2023 – Jul 2023",
    location: "Remote",
    bullets: ["Built responsive React interfaces and reusable UI components"],
  },
];

const PROJECTS = [
  ["GTMVantage", "AI outbound platform with LLM outreach, RAG and AI agents", "OpenAI, RAG, Python, Node.js, AWS"],
  ["Letter From Heart (letterfromheart.com)", "MERN platform built solo end to end, incl. hosting and growth", "MERN, AWS, Cloudflare"],
  ["Glooin (glooin.com)", "Screen recording & async video Chrome extension", "Chrome Extension, React, Node.js, AWS"],
  ["GSTWand / LegalWand", "Legal & GST AI assistant over Indian law data via RAG", "OpenAI, RAG, Vector DB"],
  ["Besto ERP", "Finance, HR & operations ERP built from scratch", "React, Node.js, SQL"],
  ["3D Product Personalizer", "Real-time 3D product customization", "React, Three.js"],
  ["PeopleGrid HRMS", "Multi-tenant HRMS, web + mobile", "MERN, React Native"],
  ["Bug Recorder (recordabug.com)", "Public Shopify App Store app", "Shopify, Node.js, AWS"],
];

// ── Document ──────────────────────────────────────────────────────────────
const doc = new PDFDocument({
  size: "A4",
  margin: MARGIN,
  bufferPages: true,
  info: { Title: `${NAME} — Résumé`, Author: NAME, Subject: TITLE },
});
const stream = fs.createWriteStream(OUT);
doc.pipe(stream);

const LEFT = MARGIN;
const WIDTH = doc.page.width - MARGIN * 2;
const BOTTOM = doc.page.height - MARGIN;

const body = (font = REGULAR, size = BODY, color = INK) => doc.font(font).fontSize(size).fillColor(color);
const gap = (points) => {
  doc.y += points;
};
// Starts a new page when fewer than `needed` points are left on this one.
const ensure = (needed) => {
  if (doc.y + needed > BOTTOM) doc.addPage();
};

function heading(text) {
  ensure(40);
  gap(9);
  body(BOLD, 10.5, ORANGE).text(text.toUpperCase(), LEFT, doc.y, { characterSpacing: 0.8, lineGap: LINE_GAP });
  const y = doc.y + 1;
  // Every section rule: 1pt, orange. save/restore keeps the stroke state from
  // leaking into (or being changed by) the text drawn around it.
  doc.save().moveTo(LEFT, y).lineTo(LEFT + WIDTH, y).lineWidth(1).strokeOpacity(1).strokeColor(ORANGE).stroke().restore();
  doc.y = y + 6;
}

// A left-aligned line with a second piece of text right-aligned on the same row.
function row(drawLeft, right, rightWidth = 110) {
  const y = doc.y;
  body(REGULAR, BODY, INK).text(right, LEFT + WIDTH - rightWidth, y, { width: rightWidth, align: "right", lineGap: LINE_GAP });
  doc.x = LEFT;
  doc.y = y;
  drawLeft(WIDTH - rightWidth - 10);
}

// ── Header ────────────────────────────────────────────────────────────────
body(BOLD, 22).text(NAME, LEFT, MARGIN);
gap(1);
body(REGULAR, 11, ORANGE_TEXT).text(TITLE);
gap(4);

const display = (url) => url.replace(/^https?:\/\//, "");
const contactParts = [
  { text: LOCATION },
  { text: CONTACT.email, link: `mailto:${CONTACT.email}` },
  { text: CONTACT.phone, link: `tel:${CONTACT.phone.replace(/[^+\d]/g, "")}` },
  { text: display(CONTACT.linkedin), link: CONTACT.linkedin },
  { text: display(CONTACT.github), link: CONTACT.github },
  { text: "Upwork", link: UPWORK_URL },
];
// The contact line must stay on one line: start at 8.5pt and shrink only as
// far as needed for the full line to fit the page width.
const SEPARATOR = "  ·  ";
const contactLine = contactParts.map((part) => part.text).join(SEPARATOR);
let contactSize = SMALL;
while (contactSize > 7 && doc.font(REGULAR).fontSize(contactSize).widthOfString(contactLine) > WIDTH) contactSize -= 0.1;
body(REGULAR, contactSize);
contactParts.forEach((part, i) => {
  const last = i === contactParts.length - 1;
  doc.text(part.text, { link: part.link ?? null, continued: true, lineBreak: false });
  doc.text(last ? "" : SEPARATOR, { link: null, continued: !last, lineBreak: false });
});
doc.x = LEFT;
doc.y += doc.currentLineHeight();
gap(5);
doc.moveTo(LEFT, doc.y).lineTo(LEFT + WIDTH, doc.y).lineWidth(1.5).strokeColor(ORANGE).stroke();
gap(2);

// ── Summary ───────────────────────────────────────────────────────────────
heading("Summary");
body().text(SUMMARY, LEFT, doc.y, { width: WIDTH, lineGap: LINE_GAP });

// ── Skills ────────────────────────────────────────────────────────────────
heading("Skills");
for (const [label, values] of SKILLS) {
  body(BOLD).text(`${label}: `, LEFT, doc.y, { width: WIDTH, lineGap: LINE_GAP, continued: true });
  body(REGULAR).text(values, { lineGap: LINE_GAP });
  gap(1);
}

// ── Experience ────────────────────────────────────────────────────────────
heading("Experience");
EXPERIENCE.forEach((job, index) => {
  if (index > 0) gap(6);
  ensure(48);
  row((width) => {
    body(BOLD).text(job.role, LEFT, doc.y, { width, lineGap: LINE_GAP, continued: true });
    body(REGULAR).text(` — ${job.company}`, { lineGap: LINE_GAP });
  }, job.dates);
  body(REGULAR, SMALL, GREY).text(job.location, LEFT, doc.y, { width: WIDTH, lineGap: LINE_GAP });
  gap(2);
  for (const bullet of job.bullets) {
    const y = doc.y;
    body().text("•", LEFT + 2, y, { lineGap: LINE_GAP });
    body().text(bullet, LEFT + 12, y, { width: WIDTH - 12, lineGap: LINE_GAP });
    gap(0.5);
  }
});

// ── Selected projects ─────────────────────────────────────────────────────
heading("Selected Projects");
for (const [name, description, tech] of PROJECTS) {
  ensure(14);
  body(BOLD).text(name, LEFT, doc.y, { width: WIDTH, lineGap: LINE_GAP, continued: true });
  body(REGULAR).text(` — ${description} — `, { lineGap: LINE_GAP, continued: true });
  body(REGULAR, BODY, GREY).text(tech, { lineGap: LINE_GAP });
  gap(1);
}

// ── Education (rendered exactly as stored in content.js) ──────────────────
heading("Education");
EDUCATION.forEach((item, index) => {
  if (index > 0) gap(3);
  ensure(28);
  row((width) => {
    body(BOLD).text(item.degree, LEFT, doc.y, { width, lineGap: LINE_GAP });
  }, item.period);
  const score = item.score ? `  ·  ${item.score}` : "";
  body().text(`${item.institution}${score}`, LEFT, doc.y, { width: WIDTH, lineGap: LINE_GAP });
});

const pages = doc.bufferedPageRange().count;
doc.end();
stream.on("finish", () => {
  const size = fs.statSync(OUT).size;
  process.stdout.write(`Wrote ${path.relative(process.cwd(), OUT)} — ${pages} page(s), ${size} bytes, contact line ${contactSize.toFixed(1)}pt\n`);
  if (pages > MAX_PAGES) {
    process.stderr.write(`Résumé is ${pages} pages; the limit is ${MAX_PAGES}.\n`);
    process.exitCode = 1;
  }
});
