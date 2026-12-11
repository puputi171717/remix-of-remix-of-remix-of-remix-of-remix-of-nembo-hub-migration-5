import { useEffect, useState } from "react";
import { openRegions } from "@/data/community-recruitment";

/** "Nempo" diikuti nama wilayah yang sedang dibuka, berganti tiap beberapa detik. */
export function NempoRegionName() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % openRegions.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, []);

  const region = openRegions[index];

  return (
    <span data-nempo-region aria-label={`Nempo ${openRegions.join(", ")}`}>
      Nempo{" "}
      <span
        key={region}
        aria-hidden="true"
        className="inline-block text-[#ffd84d] animate-[nempo-region-in_.45s_ease-out]"
      >
        {region}
      </span>
    </span>
  );
}
