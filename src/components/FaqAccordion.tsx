"use client";

import { useState } from "react";

export function FaqAccordion({
  items,
}: {
  items: { question: string; answer: string }[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-slate-200 overflow-hidden rounded-3xl border border-slate-200 bg-white">
      {items.map((item, index) => {
        const open = openIndex === index;
        return (
          <div key={item.question}>
            <button
              type="button"
              className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left"
              aria-expanded={open}
              onClick={() => setOpenIndex(open ? null : index)}
            >
              <span className="font-heading text-base font-semibold text-navy">
                {item.question}
              </span>
              <span className="text-xl text-mint" aria-hidden="true">
                {open ? "–" : "+"}
              </span>
            </button>
            {open ? (
              <p className="px-5 pb-5 text-sm leading-6 text-body">{item.answer}</p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
