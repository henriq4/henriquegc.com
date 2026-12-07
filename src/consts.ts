import type { Metadata, Site, Socials } from "@types";

export const SITE: Site = {
  TITLE: "Henrique Gabini",
  DESCRIPTION: "Henrique Gabini. Engineer. Team lead. Problem solver.",
  EMAIL: "henriq4net@gmail.com",
};

export const HOME: Metadata = {
  TITLE: "Henrique Gabini",
  DESCRIPTION: SITE.DESCRIPTION,
};

export const ABOUT: Metadata = {
  TITLE: "About",
  DESCRIPTION: "About Henrique Gabini, backend software engineer in Brazil.",
};

export const BLOG: Metadata = {
  TITLE: "Writing",
  DESCRIPTION: "Writing by Henrique Gabini.",
};

export const PROJECTS: Metadata = {
  TITLE: "Work",
  DESCRIPTION: "Work by Henrique Gabini."
};

export const SERVICES: Metadata = {
  TITLE: "Services",
  DESCRIPTION: "Backend builds, technical rescues and tech leadership by Henrique Gabini.",
};

export const SOCIALS: Socials = [
  { NAME: "email", HREF: `mailto:${SITE.EMAIL}` },
  { NAME: "linkedin", HREF: "https://www.linkedin.com/in/henriq4" },
  { NAME: "github", HREF: "https://github.com/henriq4" },
  { NAME: "résumé", HREF: "https://www.linkedin.com/in/henriq4" },
];
