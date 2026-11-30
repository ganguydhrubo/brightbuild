export interface Template {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  githubUrl?: string;
  isOfficial: boolean;
  isExperimental?: boolean;
  requiresNeon?: boolean;
}

// API Template interface from the external API
export interface ApiTemplate {
  githubOrg: string;
  githubRepo: string;
  title: string;
  description: string;
  imageUrl: string;
}

export const DEFAULT_TEMPLATE_ID = "react";
export const DEFAULT_TEMPLATE = {
  id: "react",
  title: "Motion Website",
  description:
    "Premium animated website starter: React, Tailwind, GSAP, smooth scrolling and Motion.",
  imageUrl:
    "https://raw.githubusercontent.com/ganguydhrubo/brightbuild/main/assets/templates/motion-website.png",
  isOfficial: true,
};

const PORTAL_MINI_STORE_ID = "portal-mini-store";
export const NEON_TEMPLATE_IDS = new Set<string>([PORTAL_MINI_STORE_ID]);

/**
 * Brightbuild: extra website templates bundled with the app. Each one is a
 * complete project in `scaffold-templates/<id>/`.
 */
export const BRIGHTBUILD_OVERLAY_TEMPLATE_IDS = new Set<string>(["velora"]);

export const localTemplatesData: Template[] = [
  DEFAULT_TEMPLATE,
  {
    id: "velora",
    title: "Velora SaaS Launch",
    description:
      "A polished, animated launch website with pricing, about and contact pages. Based on the free MIT Velora UI template.",
    imageUrl:
      "https://raw.githubusercontent.com/ganguydhrubo/velora-ui/main/.github/screenshots/hero.webp",
    isOfficial: true,
  },
];
