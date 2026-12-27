import type { Metadata } from "next";
import { PreviewForm } from "@/components/PreviewForm";
import { contactFields, formDone } from "@/lib/forms";
import { company } from "@/lib/site";

export const metadata: Metadata = { title: "Contact us", description: "Write to or call the Quantpip support team." };

export default function Contact() {
  return (
    <section className="form-page halves">
        <div className="half-copy">
          <h1>Contact us</h1>
          <p className="lead">Tell us what you need and we will reply by email.</p>
          <dl className="points">
            <div><dt>{company.phone}</dt><dd>{company.hours}</dd></div>
            <div><dt>{company.email}</dt><dd>For anything that needs a file attached</dd></div>
            <div><dt>{company.address}</dt><dd>Visits by appointment</dd></div>
          </dl>
        </div>
        <div className="half-panel"><PreviewForm fields={contactFields} action="Send message" done={formDone.contact} /></div>
    </section>
  );
}
