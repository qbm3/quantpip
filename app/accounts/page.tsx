import type { Metadata } from "next";
import { AccountPicker } from "@/components/AccountPicker";
import { Closing } from "@/components/Closing";
import { Faq } from "@/components/Faq";
import { PageTop } from "@/components/PageTop";
import { pickFaqs } from "@/lib/site";

export const metadata: Metadata = { title: "Accounts and costs", description: "Compare the Demo, Standard and Raw accounts: spreads, commission and first deposit." };

export default function Accounts() {
  return (
    <>
      <PageTop title="Accounts and what they cost" text="Every account gets the same markets, platform and support. The only difference is how you pay for a trade." />
      <section className="wrap block"><AccountPicker /></section>
      <section className="band">
        <div className="wrap split" data-reveal>
          <div>
            <h2>The same trade on both accounts</h2>
            <p>Buying and selling one full lot of EUR/USD (100,000 euros), where one pip is worth $10.</p>
          </div>
          <div className="table-scroll">
            <table className="table">
              <thead><tr><th scope="col">Cost</th><th scope="col">Standard</th><th scope="col">Raw</th></tr></thead>
              <tbody>
                <tr><th scope="row">Spread</th><td>1.0 pips = $10</td><td>0.1 pips = $1</td></tr>
                <tr><th scope="row">Commission</th><td>None</td><td>$3 in, $3 out = $6</td></tr>
                <tr><th scope="row">Total</th><td><b>$10</b></td><td><b>$7</b></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="wrap split split-top block" data-reveal><h2>Questions about costs</h2><Faq items={pickFaqs(3, 4, 5, 1)} /></section>
      <Closing />
    </>
  );
}
