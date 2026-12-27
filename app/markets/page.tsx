import type { Metadata } from "next";
import Link from "next/link";
import { Closing } from "@/components/Closing";
import { PageTop } from "@/components/PageTop";
import { PricePanel } from "@/components/PricePanel";
import { markets } from "@/lib/site";

export const metadata: Metadata = { title: "Markets", description: "Currencies, shares, indices, commodities and crypto on one Quantpip account." };

export default function Markets() {
  return (
    <>
      <PageTop title="Markets you can trade" text="Five groups of markets on one account. Pick one to see what is in it, what it costs and what moves the price." aside={<PricePanel />} />
      <div className="wrap block market-sections">
        {markets.map((market) => (
          <section key={market.id} className="split split-top" data-reveal>
            <div><h2>{market.name}</h2><p>{market.short}</p><Link className="more" href={`/markets/${market.id}`}>See {market.name.toLowerCase()}</Link></div>
            <table className="table">
              <thead><tr><th scope="col">Name</th><th scope="col">Typical spread</th></tr></thead>
              <tbody>{market.instruments.slice(0, 4).map(([symbol, name, spread]) => <tr key={symbol}><th scope="row">{name}</th><td className="num">{spread}</td></tr>)}</tbody>
            </table>
          </section>
        ))}
      </div>
      <Closing />
    </>
  );
}
