import { useEffect, useState } from "react";
import type { Chrome } from "@/data/content";

const grades = ["Simple", "Encre", "Crépuscule"];
const sticks = ["Marée", "Tenir", "Plus tard"];
const posterImages = [
  { src: "/a1%20(1).jpg", alt: "Page du site Taysir Assir consacrée à Sowrou" },
  { src: "/a1%20(2).jpg", alt: "Page de présentation de Taysir Assir" },
  { src: "/a1%20(3).jpg", alt: "Page du site consacrée au Thiant annuel" },
  { src: "/a1%20(4).jpg", alt: "Page du site consacrée à Thiant Mame Diarra" },
  { src: "/a1%20(5).jpg", alt: "Page du site consacrée à Ak Sangebii" },
];

export function Recorder({
  src,
  alt,
  chrome,
  line,
  tall = false,
}: {
  src: string;
  alt: string;
  chrome: Chrome;
  line: string;
  tall?: boolean;
}) {
  return (
    <div
      className={
        tall
          ? "relative min-h-0 flex-1 overflow-hidden bg-ink"
          : "relative aspect-4/3 overflow-hidden bg-ink"
      }
    >
      <img src={src} alt={alt} className="h-full w-full object-cover" />
      <div className="pointer-events-none absolute inset-0 bg-ink/25" />
      {chrome === "speak" ? <Speak line={line} /> : null}
      {chrome === "trim" ? <Trim line={line} /> : null}
      {chrome === "mute" ? <Mute line={line} /> : null}
      {chrome === "grade" ? <Grade line={line} /> : null}
      {chrome === "stick" ? <Stick line={line} /> : null}
      {chrome === "poster" ? <Poster /> : null}
    </div>
  );
}

function Speak({ line }: { line: string }) {
  return (
    <>
      <span className="absolute top-3 left-3 bg-paper px-2 py-1 text-ink t-kicker">Titre animé</span>
      <p className="absolute right-3 bottom-14 left-3 bg-ink/80 px-3 py-2 font-display text-xl leading-none text-paper uppercase">
        {line}
      </p>
      <span className="absolute bottom-3 left-1/2 size-9 -translate-x-1/2 rounded-full border-2 border-paper bg-teal" />
    </>
  );
}

function Trim({ line }: { line: string }) {
  return (
    <div className="absolute inset-x-0 bottom-0 bg-ink/85 px-3 py-3 text-paper">
      <p className="t-kicker">{line}</p>
      <div className="mt-2 flex items-center gap-2">
        <span className="h-6 w-2 bg-marker" />
        <span className="h-2 flex-1 bg-paper/40" />
        <span className="h-6 w-2 bg-marker" />
      </div>
    </div>
  );
}

function Mute({ line }: { line: string }) {
  return (
    <>
      <p className="absolute right-3 bottom-14 left-3 bg-paper px-3 py-2 font-display text-xl leading-none text-ink uppercase">
        {line}
      </p>
      <span className="absolute top-3 right-3 bg-ink px-2 py-1 text-paper t-kicker">Muet</span>
    </>
  );
}

function Grade({ line }: { line: string }) {
  return (
    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-ink/80 px-3 py-3">
      <p className="text-paper t-kicker">{line}</p>
      <div className="flex gap-1">
        {grades.map((name, index) => (
          <span
            key={name}
            className={
              index === 1
                ? "bg-marker px-2 py-1 text-ink t-kicker"
                : "bg-paper/15 px-2 py-1 text-paper t-kicker"
            }
          >
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}

function Stick({ line }: { line: string }) {
  return (
    <>
      <p className="absolute top-3 left-3 bg-marker px-2 py-1 text-ink t-kicker">{line}</p>
      <div className="absolute right-4 bottom-4 flex flex-col items-end gap-2">
        {sticks.map((name) => (
          <span key={name} className="border border-paper bg-ink/70 px-2 py-1 text-paper t-kicker">
            {name}
          </span>
        ))}
      </div>
    </>
  );
}

function Poster() {
  const [imageIndex, setImageIndex] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setImageIndex((currentIndex) => (currentIndex + 1) % posterImages.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <div className="absolute inset-x-0 top-[180px] h-[116px] w-full overflow-hidden bg-ink">
      <img
        src={posterImages[imageIndex].src}
        alt={posterImages[imageIndex].alt}
        className="h-full w-full object-contain"
      />
    </div>
  );
}
