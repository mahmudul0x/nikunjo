import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { FloatingCTA } from "@/components/site/FloatingCTA";
import { Experience } from "@/components/site/Experience";

export const Route = createFileRoute("/experience")({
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
