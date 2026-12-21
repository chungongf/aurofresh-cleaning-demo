"use client";

import { useId, useState } from "react";
import { SiteImage } from "@/components/SiteImage";

export function BeforeAfterSlider({
  title,
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
}: {
  title: string;
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
}) {
  const [value, setValue] = useState(52);
  const [mode, setMode] = useState<"slider" | "before" | "after">("slider");
  const sliderId = useId();

  return (
    <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className="relative aspect-[4/3] bg-slate-100">
        {mode !== "before" ? (
          <SiteImage
            src={afterSrc}
            alt={afterAlt}
            className="object-cover"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        ) : null}
        {mode !== "after" ? (
          <div
            className="absolute inset-0"
            style={
              mode === "slider"
                ? { clipPath: `inset(0 ${100 - value}% 0 0)` }
                : undefined
            }
          >
            <SiteImage
              src={beforeSrc}
              alt={beforeAlt}
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
        ) : null}
        {mode === "slider" ? (
          <div
            className="absolute inset-y-0 w-0.5 bg-white shadow"
            style={{ left: `${value}%` }}
            aria-hidden="true"
          />
        ) : null}
        {mode !== "after" ? (
          <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-navy">
            Before
          </span>
        ) : null}
        {mode !== "before" ? (
          <span className="absolute top-3 right-3 rounded-full bg-mint px-3 py-1 text-xs font-semibold text-white">
            After
          </span>
        ) : null}
      </div>
      <div className="space-y-4 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-heading text-xl font-semibold text-navy">{title}</h3>
          <span className="rounded-full bg-cloud px-3 py-1 text-xs font-semibold tracking-wide text-mint-dark uppercase">
            Illustrative Concept Showcase
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {(
            [
              ["slider", "Compare"],
              ["before", "Before"],
              ["after", "After"],
            ] as const
          ).map(([key, label]) => (
              <button
              key={key}
              type="button"
              aria-pressed={mode === key}
              onClick={() => setMode(key)}
              className={`inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold ${
                mode === key
                  ? "bg-mint text-white"
                  : "border border-slate-200 bg-white text-navy"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        {mode === "slider" ? (
          <label className="block text-sm text-body" htmlFor={sliderId}>
            Drag to compare
            <input
              id={sliderId}
              type="range"
              min={0}
              max={100}
              value={value}
              onChange={(event) => setValue(Number(event.target.value))}
              className="mt-2 h-11 w-full accent-mint"
            />
          </label>
        ) : null}
      </div>
    </article>
  );
}
