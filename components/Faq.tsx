"use client";
import { useId, useState } from "react";
import type { FaqItem } from "@/lib/site";

export function Faq({ items, startOpen = 0 }: { items: FaqItem[]; startOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(startOpen);
  const id = useId();
  return (
    <div className="faq">
      {items.map((item, i) => (
        <div className="faq-item" data-open={open === i} key={item.q}>
          <h3>
            <button type="button" id={`${id}-q${i}`} aria-expanded={open === i} aria-controls={`${id}-a${i}`} onClick={() => setOpen(open === i ? null : i)}>
              {item.q}
              <span className="faq-sign" aria-hidden="true" />
            </button>
          </h3>
          <div className="faq-panel" id={`${id}-a${i}`} role="region" aria-labelledby={`${id}-q${i}`} inert={open !== i}>
            <div><p>{item.a}</p></div>
          </div>
        </div>
      ))}
    </div>
  );
}
