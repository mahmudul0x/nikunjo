import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { FloatingCTA } from "@/components/site/FloatingCTA";
import { Experience } from "@/components/site/Experience";

export const Route = createFileRoute("/experience")({
  head: () => ({
    meta: [
      { title: "Sundarban Experiences | Nikunjo Valley" },
      {
        name: "description",
        content:
          "Mangrove boat tours, sunrise wildlife walks and golden-hour river cruises curated by local naturalists.",
      },
      { property: "og:title", content: "Sundarban Experiences — Nikunjo Valley" },
      {
        property: "og:description",
        content: "Cinematic moments on the edge of the Sundarbans.",
      },
    ],
  }),
  component: () => (
    <main className="bg-cream text-mangrove">
      <Nav />
      <div className="pt-24">
        <Experience />
      </div>
      <Footer />
      <FloatingCTA />
    </main>
  ),
});
