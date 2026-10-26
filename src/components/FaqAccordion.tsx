"use client";

import { useState } from "react";
import type { FaqItem } from "@/data/faqs";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="space-y-3">
      {items.map((item, idx) => (
        <div key={item.q} className="overflow-hidden rounded-xl bg-navy text-white">
          <button
            type="button"
            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium uppercase"
            onClick={() => setOpen(open === idx ? null : idx)}
          >
            {item.q}
            <span className="text-lg">{open === idx ? "–" : "+"}</span>
          </button>
          {open === idx && (
            <p className="bg-white px-5 py-4 text-sm font-normal normal-case leading-7 text-muted">{item.a}</p>
          )}
        </div>
      ))}
    </div>
  );
}
