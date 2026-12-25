import type { Metadata } from "next";

/* Preview of the cohesive-colour homepage (redesign-cohesion branch). Renders
   the real homepage, so what gets approved here is exactly what ships. Delete
   this route when the branch goes live. */

export const metadata: Metadata = {
  title: "Homepage mockup",
  robots: { index: false, follow: false },
};

export { default } from "@/app/page";
