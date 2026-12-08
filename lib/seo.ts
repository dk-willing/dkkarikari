import { site } from "@/data/site";

/**
 * The site's public address, used for canonical links, the sitemap and social previews.
 * Set NEXT_PUBLIC_SITE_URL (e.g. https://davidkarikari.com) in your hosting settings.
 * On Vercel it falls back to your production domain automatically.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "") ||
  "http://localhost:3000"
).replace(/\/+$/, "");

export const seo = {
  title: `${site.name} - Software Engineer`,
  description:
    "David Karikari is a software engineer in Ghana working on backend and DevOps - building APIs with Node.js and Java (Spring Boot), and shipping them with Docker, Kubernetes and CI/CD.",
  keywords: [
    "David Karikari", "software engineer", "backend developer", "DevOps engineer", "Node.js", "Java",
    "Spring Boot", "TypeScript", "Docker", "Kubernetes", "Ghana", "Accra", "AmaliTech", "portfolio",
  ],
};

/** schema.org data that helps search engines understand who you are */
export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: site.name,
        url: siteUrl,
        image: `${siteUrl}/icon-512.png`,
        jobTitle: "Software Engineer",
        description: seo.description,
        worksFor: { "@type": "Organization", name: site.company.name, url: site.company.url },
        address: { "@type": "PostalAddress", addressCountry: "GH" },
        knowsAbout: ["Backend development", "DevOps", "Node.js", "Java", "Spring Boot", "Docker", "Kubernetes", "CI/CD"],
        sameAs: [site.socials.linkedin, site.socials.x, site.socials.github],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: site.name,
        publisher: { "@id": `${siteUrl}/#person` },
        inLanguage: "en",
      },
    ],
  };
}

/** Safe way to put JSON-LD in a <script> tag */
export const jsonLd = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });
