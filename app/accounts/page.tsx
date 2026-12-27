import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { Closing } from "@/components/Closing";
import { CostCalculator } from "@/components/CostCalculator";
import { Faq } from "@/components/Faq";
import { PageTop } from "@/components/PageTop";
import { accounts, pickFaqs } from "@/lib/site";
import learn from "@/public/images/learn.webp";

export const metadata: Metadata = { title: "Accounts and costs", description: "Compare the Demo, Standard and Raw accounts: spreads, commission and first deposit." };

export default function Accounts() {
  return (
    <>
      <PageTop title="Pick the account that fits" text="Every account has the same markets, platform and support. The only difference is how you pay for a trade." image={learn} alt="Hands writing in a notebook next to a laptop" />
      <section className="wrap block">
        <div className="account-cards">
          {accounts.map((a) => (
            <article key={a.id} data-id={a.id}>
              <h2>{a.name}</h2>
              <p>{a.line}</p>
              <dl>
                <div><dt>First deposit</dt><dd>{a.deposit}</dd></div>
                <div><dt>Spread</dt><dd>{a.spread}</dd></div>
                <div><dt>Commission</dt><dd>{a.commission}</dd></div>
                <div><dt>Funds</dt><dd>{a.funds}</dd></div>
              </dl>
              <Button href="/open-account" kind={a.id === "standard" ? "main" : "quiet"}>{a.action}</Button>
            </article>
          ))}
        </div>
      </section>
      <section className="wrap" data-reveal>
        <div className="panel split">
          <div><h2>Which one costs less?</h2><p>For the same EUR/USD trade, Raw costs $7 per lot and Standard costs $10. Raw needs a larger first deposit.</p></div>
          <CostCalculator />
        </div>
      </section>
      <section className="wrap split split-top block" data-reveal><h2>Questions about costs</h2><Faq items={pickFaqs(3, 4, 5, 1)} /></section>
      <Closing />
    </>
  );
}
