// ============================================================
//  EDIT THIS FILE — all the content on your portfolio lives here
// ============================================================

import journey from "@/content/journey.json";

export type Project = {
  name: string;
  desc: string;
  status: "live" | "in dev";
  url: string;
  big?: boolean;
  /** optional screenshot in /public, e.g. "/projects/my-app.png" */
  image?: string;
  /** used for the placeholder illustration when there's no image */
  colors: [string, string] | [string, string, string];
};

type Tool = { name: string; icon?: string };
/** One "commit" in the git log section. Newest first in content/journey.json. */
export type JourneyEntry = { type: "feat" | "fix" | "refactor" | "chore" | "init" | string; scope?: string; message: string; date?: string; note?: string };
/** A stack row: either a flat list of `items`, or `sub` lists that each get a small heading. */
export type StackGroup = { group: string; items?: Tool[]; sub?: { name: string; items: Tool[] }[] };

export const site = {
  name: "David Karikari",
  initials: "DK",
  role: "Backend & DevOps Engineer",
  location: "Ghana",
  timezone: "Africa/Accra",
  tzShort: "GMT",
  updated: "Dec 2026",
  booking: "https://cal.com/", // your name in the hero links here
  cv: "https://example.com/cv.pdf",

  company: { name: "AmaliTech", url: "https://www.amalitech.org" },

  socials: {
    linkedin: "https://linkedin.com/in/yourname",
    x: "https://x.com/yourname",
    github: "https://github.com/dk-willing",
    email: "mailto:davidkarikari01@gmail.com",
  },

  // The little profile card that pops up when someone hovers a social link.
  // Set verified: true only on platforms where your account really is verified.
  profiles: {
    linkedin: { label: "LinkedIn", verified: true, tagline: "Software Engineer · AmaliTech", cta: "View profile" },
    x: { label: "X", verified: true, tagline: "Notes on backend, DevOps and building in public", cta: "View profile" },
    github: { label: "GitHub", verified: false, tagline: "Code, experiments and side projects", cta: "View profile" },
    email: { label: "Email", verified: false, tagline: "Best way to reach me about work", cta: "Send an email" },
  } as Record<string, { label: string; verified: boolean; tagline: string; cta: string }>,

  projects: [
    { name: "Project One", desc: "Developer tool", status: "live", url: "https://example.com", big: true, colors: ["#dfe7f5", "#2563eb"] },
    { name: "Project Two", desc: "Learning product", status: "live", url: "https://example.com", colors: ["#f6e9dd", "#d9483b"] },
    { name: "Side Studio", desc: "Design & engineering studio", status: "in dev", url: "#", colors: ["#ecebe7", "#a855f7"] },
  ] as Project[],

  // The fanned card stack at the top of the homepage.
  // Put screenshots in public/showcase/ and set image: "/showcase/file.png" on each.
  showcase: [
    { title: "Project One", url: "https://example.com", colors: ["#1d4ed8", "#bfdbfe", "#1e3a8a"] },
    { title: "API dashboard", url: "#", colors: ["#262626", "#a3a3a3", "#0a0a0a"] },
    { title: "Project Two", url: "https://example.com", colors: ["#1c1917", "#e7e5e4", "#44403c"] },
    { title: "CI/CD pipeline", url: "#", colors: ["#4a3a28", "#f6e9dd", "#2b2117"] },
    { title: "Side Studio", url: "#", colors: ["#111827", "#38bdf8", "#1f2937"] },
  ] as { title: string; url: string; image?: string; colors: [string, string, string] }[],

  // Your journey (the "## git log" section) lives in content/journey.json
  journey: journey as JourneyEntry[],

  // Your tech stack. `icon` must be a key in components/StackIcon.tsx (leave it out for a text badge).
  stack: [
    {
      group: "Frontend",
      items: [
        { name: "HTML", icon: "html" },
        { name: "CSS", icon: "css" },
        { name: "JavaScript", icon: "javascript" },
        { name: "TypeScript", icon: "typescript" },
        { name: "React", icon: "react" },
        { name: "Next.js", icon: "nextjs" },
        { name: "Tailwind CSS", icon: "tailwind" },
      ],
    },
    {
      group: "Backend",
      sub: [
        {
          name: "Node.js",
          items: [
            { name: "Node.js", icon: "node" },
            { name: "TypeScript", icon: "typescript" },
            { name: "Express", icon: "express" },
            { name: "NestJS", icon: "nestjs" },
            { name: "Prisma", icon: "prisma" },
            { name: "Jest", icon: "jest" },
          ],
        },
        {
          name: "Java",
          items: [
            { name: "Java", icon: "java" },
            { name: "Spring Boot", icon: "springboot" },
            { name: "Spring Security", icon: "springsecurity" },
            { name: "Hibernate / JPA", icon: "hibernate" },
            { name: "Maven", icon: "maven" },
            { name: "Gradle", icon: "gradle" },
            { name: "JUnit", icon: "junit" },
          ],
        },
      ],
    },
    {
      group: "Data & APIs",
      items: [
        { name: "PostgreSQL", icon: "postgres" },
        { name: "MySQL", icon: "mysql" },
        { name: "MongoDB", icon: "mongodb" },
        { name: "Redis", icon: "redis" },
        { name: "Kafka", icon: "kafka" },
        { name: "REST", icon: "swagger" },
        { name: "JWT", icon: "jwt" },
      ],
    },
    {
      group: "Cloud & DevOps",
      items: [
        { name: "Docker", icon: "docker" },
        { name: "Kubernetes", icon: "kubernetes" },
        { name: "AWS" },
        { name: "GitHub Actions", icon: "githubactions" },
        { name: "Terraform", icon: "terraform" },
        { name: "Linux", icon: "linux" },
        { name: "Nginx", icon: "nginx" },
        { name: "Git", icon: "git" },
      ],
    },
    {
      group: "Tools",
      items: [
        { name: "VS Code" },
        { name: "IntelliJ IDEA", icon: "intellij" },
        { name: "Postman", icon: "postman" },
        { name: "GitHub", icon: "github" },
        { name: "DBeaver", icon: "dbeaver" },
        { name: "Bash", icon: "bash" },
        { name: "Figma", icon: "figma" },
        { name: "Jira", icon: "jira" },
        { name: "Notion", icon: "notion" },
        { name: "Vercel", icon: "vercel" },
      ],
    },
  ] as StackGroup[],

  // Blog posts live in content/writing/*.md (one file per post)

  about:
    "Backend & DevOps engineer. National Service Personnel at AmaliTech (2026), working on backend and DevOps. Frontend developer intern at AmaliTech, Nov - Dec 2025. I like building reliable systems people enjoy using.",
};

export const firstName = site.name.split(" ")[0].toLowerCase();
