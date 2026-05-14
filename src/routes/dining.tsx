import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { FloatingCTA } from "@/components/site/FloatingCTA";
import { Dining } from "@/components/site/Dining";

export const Route = createFileRoute("/dining")({
  component: () => (
    <main className="bg-cream text-mangrove">
      <Nav />
      <div className="pt-24">
        <Dining />
      </div>
      <Footer />
      <FloatingCTA />
    </main>
  ),
});
