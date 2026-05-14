import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

const SRC =
  "https://cdn.pixabay.com/audio/2022/03/15/audio_1718e49cae.mp3"; // forest ambience (CC0)

export function AmbientSound() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const a = new Audio(SRC);
    a.loop = true;
    a.volume = 0.35;
    audioRef.current = a;
    return () => {
      a.pause();
      audioRef.current = null;
    };
  }, []);

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (on) {
      a.pause();
      setOn(false);
    } else {
      a.play().then(() => setOn(true)).catch(() => setOn(false));
    }
  };

  return (
    <button
      onClick={toggle}
      aria-label={on ? "Mute ambient nature sound" : "Play ambient nature sound"}
      className="fixed bottom-6 left-6 z-50 group flex items-center gap-3 px-4 py-3 bg-mangrove/85 backdrop-blur-md text-cream border border-cream/20 hover:bg-mangrove transition-all"
    >
      {on ? <Volume2 size={18} className="text-sand" /> : <VolumeX size={18} />}
      <span className="eyebrow text-[0.6rem] hidden sm:inline">
        {on ? "Forest Sound · On" : "Forest Sound"}
      </span>
    </button>
  );
}
