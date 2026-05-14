import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { FloatingCTA } from "@/components/site/FloatingCTA";
import { Gallery } from "@/components/site/Gallery";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery | Nikunjo Valley Mangrove Resort" },
      {
        name: "description",
        content:
          "A visual diary of Nikunjo Valley — wooden villas, river sunsets, mangrove canopies and quiet hours.",
      },
      { property: "og:title", content: "Gallery — Nikunjo Valley" },
      {
        property: "og:description",
        content: "Photographs of the forest, the river, and the long quiet hour.",
      },
    ],
  }),
  component: () => (
    <main className="bg-cream text-mangrove">
      <Nav />
      <div className="pt-24">
        <Gallery />
      </div>
      <Footer />
      <FloatingCTA />
    </main>
  ),
});
