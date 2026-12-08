import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

const DIR = path.join(process.cwd(), "content", "writing");

export type PostMeta = {
  slug: string;
  title: string;
  date: string; // YYYY-MM-DD
  summary: string;
  readingTime: number; // minutes
};

function parse(file: string) {
  const raw = fs.readFileSync(path.join(DIR, file), "utf8").replace(/\r\n/g, "\n");
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  const data: Record<string, string> = {};
  let body = raw;
  if (m) {
    for (const line of m[1].split("\n")) {
      const i = line.indexOf(":");
      if (i > 0) data[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, "");
    }
    body = m[2];
  }
  const slug = file.replace(/\.md$/, "");
  const words = body.split(/\s+/).filter(Boolean).length;
  const meta: PostMeta = {
    slug,
    title: data.title ?? slug,
    date: data.date ?? "",
    summary: data.summary ?? "",
    readingTime: Math.max(1, Math.round(words / 220)),
  };
  return { meta, body };
}

export function getPosts(): PostMeta[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => parse(f).meta)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export async function getPost(slug: string) {
  const file = `${slug}.md`;
  if (!/^[a-z0-9-]+$/i.test(slug) || !fs.existsSync(path.join(DIR, file))) return null;
  const { meta, body } = parse(file);
  const html = await marked.parse(body);
  return { meta, html };
}

export function formatDate(d: string, long = false) {
  if (!d) return "";
  const [y, m, day] = d.split("-").map(Number);
  const date = new Date(y, (m || 1) - 1, day || 1);
  return date.toLocaleDateString("en-US", long ? { day: "numeric", month: "long", year: "numeric" } : { month: "short", year: "numeric" });
}
