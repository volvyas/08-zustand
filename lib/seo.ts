// Shared values for page metadata (SEO and Open Graph).
// Set NEXT_PUBLIC_SITE_URL to the deployed address (e.g. on Vercel).
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://08-zustand.vercel.app";

export const SITE_NAME = "NoteHub";

export const OG_IMAGE = {
  url: "https://ac.goit.global/fullstack/react/notehub-og-meta.jpg",
  width: 1200,
  height: 630,
  alt: "NoteHub — personal notes app",
};
