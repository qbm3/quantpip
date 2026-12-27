import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { Closing } from "@/components/Closing";
import { Faq } from "@/components/Faq";
import { PageTop } from "@/components/PageTop";
import { PricePanel, type Quote } from "@/components/PricePanel";
import { markets, pickFaqs } from "@/lib/site";

/** The sample quote beside each market's introduction. */
const quotes: Record<string, Quote> = {
  forex: { tab: "EUR/USD", name: "Euro / US dollar", sell: "1.0851", buy: "1.0852", change: 0.24, seed: 14 },
  shares: { tab: "AAPL", name: "Apple share", sell: "227.46", buy: "227.48", change: -0.36, seed: 33 },
  indices: { tab: "US500", name: "US 500", sell: "5,918.0", buy: "5,918.4", change: 0.42, seed: 47 },
  commodities: { tab: "XAU/USD", name: "Gold, per ounce", sell: "2,641.15", buy: "2,641.30", change: 0.81, seed: 29 },
  crypto: { tab: "BTC/USD", name: "Bitcoin / US dollar", sell: "96,192", buy: "96,240", change: 1.92, seed: 58 },
};

type Props = { params: Promise<{ id: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => markets.map(({ id }) => ({ id }));
const find = async (params: Props["params"]) => {
  const { id } = await params;
  return markets.find((m) => m.id === id)!;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const market = await find(params);
  return { title: market.name, description: market.short };
}

export default async function MarketPage({ params }: Props) {
  const market = await find(params);
  return (
    <>
      <PageTop title={`Trade ${market.name.toLowerCase()}`} text={market.intro} aside={<PricePanel quotes={[quotes[market.id]]} />}>
        <Button href="/open-account">Open account</Button>
        <Button href="/open-account" kind="quiet">Try the demo</Button>
      </PageTop>
      <section className="wrap block">
        <dl className="summary">
          <div><dt>Spread</dt><dd>{market.spread}</dd></div>
          <div><dt>Leverage</dt><dd>{market.leverage}</dd></div>
          <div><dt>Open</dt><dd>{market.hours}</dd></div>
        </dl>
      </section>
      <section className="wrap split split-top" data-reveal>
        <div><h2>Popular in {market.name.toLowerCase()}</h2><p>Typical spreads on a Standard account during busy hours.</p></div>
        <div className="table-scroll">
          <table className="table">
            <thead><tr><th scope="col">Symbol</th><th scope="col">Name</th><th scope="col">Typical spread</th></tr></thead>
            <tbody>{market.instruments.map(([symbol, name, spread]) => <tr key={symbol}><th scope="row">{symbol}</th><td>{name}</td><td className="num">{spread}</td></tr>)}</tbody>
          </table>
        </div>
      </section>
      <section className="wrap block" data-reveal>
        <h2>What moves the price</h2>
        <div className="trio">{market.moves.map((m) => <div key={m.title}><h3>{m.title}</h3><p>{m.text}</p></div>)}</div>
      </section>
      <section className="band">
        <div className="wrap split split-top" data-reveal><h2>Costs and leverage</h2><Faq items={pickFaqs(3, 5, 8, 7)} /></div>
      </section>
      <Closing />
    </>
  );
}
