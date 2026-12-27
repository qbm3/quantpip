import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { Closing } from "@/components/Closing";
import { Faq } from "@/components/Faq";
import { PageTop } from "@/components/PageTop";
import { marketAlt, marketArt } from "@/lib/art";
import { markets, pickFaqs } from "@/lib/site";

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
      <PageTop title={`Trade ${market.name.toLowerCase()}`} text={market.intro} image={marketArt[market.id]} alt={marketAlt[market.id]}>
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
      <section style={{ marginBottom: 128 }}>
        <div className="wrap split split-top" data-reveal><h2>Costs and leverage</h2><Faq items={pickFaqs(3, 5, 8, 7)} /></div>
      </section>
      <Closing />
    </>
  );
}
