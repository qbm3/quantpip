import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { Faq } from "@/components/Faq";
import { PageTop } from "@/components/PageTop";
import { company, faqs } from "@/lib/site";

export const metadata: Metadata = { title: "Help", description: "Answers about opening an account, costs, deposits, withdrawals and trading with Quantpip." };

export default function Help() {
  const groups = [...new Set(faqs.map((f) => f.group))];
  return (
    <>
      <PageTop title="How can we help?" text="Answers to the questions we hear most. If yours is missing, write to us." />
      <section className="wrap block split split-top">
        <div>
          <h2>Still stuck?</h2>
          <p>{company.hours}.</p>
          <Button href="/contact">Contact us</Button>
        </div>
        <div>{groups.map((group) => <div className="faq-group" key={group}><h2>{group}</h2><Faq items={faqs.filter((f) => f.group === group)} startOpen={null} /></div>)}</div>
      </section>
    </>
  );
}
