import {
  siHtml5, siCss, siJavascript, siTypescript, siReact, siNextdotjs, siTailwindcss,
  siNodedotjs, siExpress, siNestjs, siPython, siDjango, siPostgresql, siMongodb, siRedis, siPrisma,
  siOpenjdk, siSpringboot, siSpringsecurity, siHibernate, siApachemaven, siGradle, siJunit5, siJest,
  siMysql, siApachekafka, siSwagger, siJsonwebtokens,
  siIntellijidea, siPostman, siGithub, siDbeaver, siGnubash, siFigma, siJira, siNotion,
  siDocker, siKubernetes, siGithubactions, siTerraform, siLinux, siNginx, siGit, siGooglecloud, siVercel, siJenkins,
  type SimpleIcon,
} from "simple-icons";

// Logos from simple-icons (https://simpleicons.org). Add more by importing them and adding a key.
const ICONS: Record<string, SimpleIcon> = {
  html: siHtml5, css: siCss, javascript: siJavascript, typescript: siTypescript, react: siReact,
  nextjs: siNextdotjs, tailwind: siTailwindcss, node: siNodedotjs, express: siExpress, nestjs: siNestjs,
  python: siPython, django: siDjango, postgres: siPostgresql, mongodb: siMongodb, redis: siRedis, prisma: siPrisma,
  java: siOpenjdk, springboot: siSpringboot, springsecurity: siSpringsecurity, hibernate: siHibernate,
  maven: siApachemaven, gradle: siGradle, junit: siJunit5, jest: siJest,
  mysql: siMysql, kafka: siApachekafka, swagger: siSwagger, jwt: siJsonwebtokens,
  intellij: siIntellijidea, postman: siPostman, github: siGithub, dbeaver: siDbeaver, bash: siGnubash,
  figma: siFigma, jira: siJira, notion: siNotion,
  docker: siDocker, kubernetes: siKubernetes, githubactions: siGithubactions, terraform: siTerraform,
  linux: siLinux, nginx: siNginx, git: siGit, gcp: siGooglecloud, vercel: siVercel, jenkins: siJenkins,
};

// Brand colours that are too dark to see in dark mode get the page ink colour instead
const MONO = new Set(["nextjs", "express", "vercel", "prisma", "java", "kafka", "jwt", "intellij", "github", "dbeaver", "notion"]);

export default function StackIcon({ icon, name }: { icon?: string; name: string }) {
  const si = icon ? ICONS[icon] : undefined;
  if (!si) {
    return <span className="si si-txt mono" aria-hidden="true">{name.slice(0, 3).toUpperCase()}</span>;
  }
  return (
    <svg className="si" viewBox="0 0 24 24" aria-hidden="true" style={{ ["--brand" as string]: MONO.has(icon!) ? "var(--ink)" : `#${si.hex}` }}>
      <path d={si.path} />
    </svg>
  );
}
