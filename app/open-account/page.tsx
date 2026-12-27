import type { Metadata } from "next";
import { PreviewForm } from "@/components/PreviewForm";
import { formDone, openAccountFields } from "@/lib/forms";
import { steps } from "@/lib/site";

export const metadata: Metadata = { title: "Open an account", description: "Open a Quantpip account from $50, or start with a free demo." };

export default function OpenAccount() {
  return (
    <section className="form-page halves">
        <div className="half-copy">
          <h1>Open your account</h1>
          <p className="lead">Start with a free demo or go straight to a real account. You can change later.</p>
          <dl className="points">{steps.map((s) => <div key={s.title}><dt>{s.title}</dt><dd>{s.text}</dd></div>)}</dl>
        </div>
        <div className="half-panel"><PreviewForm fields={openAccountFields} action="Continue" done={formDone.open} /></div>
    </section>
  );
}
