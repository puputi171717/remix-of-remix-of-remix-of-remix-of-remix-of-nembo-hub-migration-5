import { useEffect, useState } from "react";
import { openRegions } from "@/data/community-recruitment";

/** "Nempo" diikuti nama wilayah yang sedang dibuka, berganti halus tiap beberapa detik. */
export function NempoRegionName() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % openRegions.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, []);

  const previous = (index - 1 + openRegions.length) % openRegions.length;

  return (
    <span
      data-nempo-region
      aria-label={`Nempo ${openRegions.join(", ")}`}
      className="inline-flex items-baseline gap-[0.28em]"
    >
      <span>Nempo</span>
      {/* Semua nama ditumpuk di satu sel supaya lebarnya tetap dan pergantiannya saling melebur. */}
      <span aria-hidden="true" className="-my-1 inline-grid overflow-hidden py-1 text-[#ffd84d]">
        {openRegions.map((region, i) => {
          const state = i === index ? "active" : i === previous ? "leaving" : "waiting";
          return (
            <span
              key={region}
              data-state={state}
              className={
                "col-start-1 row-start-1 transition-[opacity,transform,filter] duration-700 ease-[cubic-bezier(.22,1,.36,1)] will-change-transform " +
                (state === "active"
                  ? "translate-y-0 opacity-100 blur-0"
                  : state === "leaving"
                    ? "-translate-y-[55%] opacity-0 blur-[3px]"
                    : "translate-y-[55%] opacity-0 blur-[3px] duration-0")
              }
            >
              {region}
            </span>
          );
        })}
      </span>
    </span>
  );
}
