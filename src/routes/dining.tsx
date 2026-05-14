import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { FloatingCTA } from "@/components/site/FloatingCTA";
import { Dining } from "@/components/site/Dining";

export const Route = createFileRoute("/dining")({
  head: () => ({
    meta: [
      { title: "Riverside Dining | Nikunjo Valley" },
      {
        name: "description",
        content:
          "Slow-cooked Bengali heritage cuisine, fresh estuary seafood and lantern-lit riverside BBQ at Nikunjo Valley.",
      },
      { property: "og:title", content: "Riverside Dining — Nikunjo Valley" },
      {
        property: "og:description",
        content: "Bengali heritage cuisine by lantern light, on the Sundarban river.",
      },
    ],
  }),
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
