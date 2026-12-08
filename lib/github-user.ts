import { site } from "@/data/site";

/** GitHub username, taken from the GitHub link in data/site.ts */
export const githubUser = site.socials.github.replace(/\/+$/, "").split("/").pop() ?? "";
