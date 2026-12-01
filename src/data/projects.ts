import type { ImageMetadata } from "astro";
import glimpseOg from "../assets/glimpse-og.webp";
import hubleadOg from "../assets/hublead-og.webp";
import litheOg from "../assets/lithe-og.webp";
import murmurOg from "../assets/murmur-og.webp";

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  kind: string;
  year: string;
  role: string;
  platform: string;
  url: string;
  urlLabel: string;
  source?: string;
  image: ImageMetadata;
  imageAlt: string;
  description: string;
  pitch: string;
  stack: string[];
  featured: boolean;
}

export const projects: Project[] = [
  {
    slug: "lithe",
    name: "Lithe",
    tagline: "Every morning, know how far to go.",
    kind: "Side project",
    year: "2026",
    role: "Solo: product, design, backend, app, site",
    platform: "Web, phone and desktop",
    url: "https://www.lithe.health/en/",
    urlLabel: "lithe.health",
    image: litheOg,
    imageAlt: "Lithe: Every morning, know how far to go. Your watch and sport app data, read for you and your AI.",
    description:
      "Health coach that reads your watch, ring or band and your sport apps, and tells you each morning how well you recovered, how much effort your body can take and when to go to bed. Recovery, sleep, effort, stress and health age are compared with your own normal, never a population average, and a private MCP link lets Claude, ChatGPT or Gemini read the same data.",
    pitch: "Built solo end to end: a Go API that syncs Google Health and Strava and computes the scores, an OAuth 2.1 MCP server, a React app, an Astro landing page and the brand.",
    stack: ["Go", "PostgreSQL", "React", "MCP"],
    featured: true,
  },
  {
    slug: "murmur",
    name: "Murmur",
    tagline: "Speak. It writes.",
    kind: "Side project",
    year: "2026",
    role: "Solo: design, Swift app, site",
    platform: "macOS",
    url: "https://murmur.dissi.fr",
    urlLabel: "murmur.dissi.fr",
    image: murmurOg,
    imageAlt: "Murmur: Speak. It writes. Free AI dictation for Mac.",
    description:
      "Free on-device AI dictation for macOS. Hold a hotkey, speak naturally, and Apple Intelligence rewrites your words into clean, professional text typed straight into any app. 100% private: no cloud, no account, no telemetry.",
    pitch: "Designed, built and shipped solo: the native Swift app, the Apple Intelligence pipeline, and the marketing site.",
    stack: ["Swift", "macOS", "Apple Intelligence", "Next.js"],
    featured: true,
  },
  {
    slug: "glimpse",
    name: "Glimpse",
    tagline: "Every screenshot, named and found.",
    kind: "Side project · open source",
    year: "2026",
    role: "Solo: design, Swift app, site, releases",
    platform: "macOS",
    url: "https://glimpse-phi-plum.vercel.app",
    urlLabel: "glimpse-phi-plum.vercel.app",
    source: "https://github.com/alexdissi/Glimpse",
    image: glimpseOg,
    imageAlt: "Glimpse landing page: Every screenshot, named and found, above the Glimpse library window.",
    description:
      "Menu-bar screenshot app for macOS. Every capture gets a real name from what's on screen, every word becomes searchable, and the Desktop stays clean. On MacBooks with a notch, the notch becomes the capture launcher and each new shot drops into it.",
    pitch: "Built solo in Swift and SwiftUI, fully on-device with Apple Vision and Apple Intelligence, with an Astro landing page and a GitHub Actions release pipeline that ships the DMG.",
    stack: ["Swift", "SwiftUI", "Apple Vision", "Astro"],
    featured: true,
  },
  {
    slug: "hublead",
    name: "Hublead",
    tagline: "LinkedIn, synced with your CRM.",
    kind: "Work",
    year: "Since 2025",
    role: "Software Engineer",
    platform: "Chrome extension, web",
    url: "https://www.hublead.io",
    urlLabel: "hublead.io",
    image: hubleadOg,
    imageAlt: "Hublead logo on a purple gradient",
    description:
      "Chrome extension that connects LinkedIn to HubSpot: sales teams import contacts, sync conversations and log activities without ever leaving LinkedIn.",
    pitch: "I build it across the stack: Go backend services and a React front-end, serving thousands of sales professionals every day.",
    stack: ["Go", "React", "Chrome Extension", "HubSpot API"],
    featured: false,
  },
];
