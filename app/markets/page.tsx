import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Closing } from "@/components/Closing";
import { PageTop } from "@/components/PageTop";
import { marketAlt, marketArt } from "@/lib/art";
import { markets } from "@/lib/site";

export const metadata: Metadata = { title: "Markets", description: "Currencies, shares, indices, commodities and crypto on one Quantpip account." };

export default function Markets() {
  return (
    <>
      <PageTop title="Markets you can trade" text="Five groups of markets on one account. Pick one to see what is in it, what it costs and what moves the price." image={marketArt.indices} alt={marketAlt.indices} />
      {markets.map((market, i) => (
        <section key={market.id} className="market-rows" data-flip={i % 2 === 1} data-reveal>
          <div className="wrap split">
            <div>
              <h2>{market.name}</h2>
              <p>{market.short}</p>
              <dl className="points">
                <div><dt>{market.spread}</dt><dd>Lowest spread</dd></div>
                <div><dt>{market.leverage}</dt><dd>Highest leverage</dd></div>
              </dl>
              <Link className="more" href={`/markets/${market.id}`}>See {market.name.toLowerCase()}</Link>
            </div>
            <Image src={marketArt[market.id]} alt={marketAlt[market.id]} />
          </div>
        </section>
      ))}
      <Closing />
    </>
  );
}
