import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    pannellum?: {
      viewer: (el: HTMLElement, cfg: Record<string, unknown>) => { destroy: () => void };
    };
  }
}

let loadingPromise: Promise<void> | null = null;

const ensurePannellum = () => {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.pannellum) return Promise.resolve();
  if (loadingPromise) return loadingPromise;

  loadingPromise = new Promise<void>((resolve) => {
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.css";
    document.head.appendChild(css);

    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.js";
    script.async = true;
    script.onload = () => resolve();
    document.body.appendChild(script);
  });
  return loadingPromise;
};

export function Panorama360({ image, className = "" }: { image: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let viewer: { destroy: () => void } | null = null;
    let cancelled = false;
    ensurePannellum().then(() => {
      if (cancelled || !ref.current || !window.pannellum) return;
      viewer = window.pannellum.viewer(ref.current, {
        type: "equirectangular",
        panorama: image,
        autoLoad: true,
        autoRotate: -2,
        showControls: true,
        compass: false,
        hfov: 110,
        backgroundColor: [0.1, 0.18, 0.14],
      });
      setReady(true);
    });
    return () => {
      cancelled = true;
      try {
        viewer?.destroy();
      } catch {
        /* noop */
      }
    };
  }, [image]);

  return (
    <div className={`relative bg-mangrove ${className}`}>
      <div ref={ref} className="w-full h-full" />
      {!ready && (
        <div className="absolute inset-0 flex items-center justify-center text-cream/60 eyebrow">
          Loading 360° preview…
        </div>
      )}
    </div>
  );
}
