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

// Brightbuild: website-only, so only the motion website starter is offered.
export const localTemplatesData: Template[] = [DEFAULT_TEMPLATE];
