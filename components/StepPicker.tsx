"use client";
import { useState } from "react";
import { steps } from "@/lib/site";

/** The four steps to a first trade. Opening one closes the others. */
export function StepPicker() {
  const [open, setOpen] = useState(0);
  return (
    <ol className="step-picker">
      {steps.map((step, i) => (
        <li key={step.title} data-open={open === i}>
          <button type="button" aria-expanded={open === i} onClick={() => setOpen(i)}><i aria-hidden="true">{i + 1}</i>{step.title}</button>
          <div className="faq-panel"><div><p>{step.text}</p></div></div>
        </li>
      ))}
    </ol>
  );
}
