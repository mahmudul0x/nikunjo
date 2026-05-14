import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { FloatingCTA } from "@/components/site/FloatingCTA";
import { Gallery } from "@/components/site/Gallery";

export const Route = createFileRoute("/gallery")({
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
