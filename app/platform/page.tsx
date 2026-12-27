import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { Closing } from "@/components/Closing";
import { FilledPhone, HomePhone } from "@/components/Phone";
import { DeskScreen } from "@/components/Screen";

export const metadata: Metadata = { title: "Platform", description: "Trade in your browser or on your phone. Charts, orders and costs on one screen." };

const tools = [
  ["Charts", "Switch between one-minute and monthly views, draw on the chart and save your layout."],
  ["Orders", "Buy or sell now, or set the price you want and let the order wait."],
  ["Price alerts", "Choose a price and get a message on your phone when the market reaches it."],
];

export default function Platform() {
  return (
    <>
      <section className="page-top">
        <div className="wrap">
          <h1>One platform for every market</h1>
          <p className="lead">It opens in your browser, so there is nothing to install. Log in on any computer and your charts are where you left them.</p>
          <div className="actions"><Button href="/open-account">Open account</Button><Button href="/open-account" kind="quiet">Try the demo</Button></div>
          <div style={{ marginTop: 56 }}><DeskScreen /></div>
        </div>
      </section>
      <section className="wrap block" data-reveal>
        <h2>The tools you use every day</h2>
        <div className="trio">{tools.map(([title, text]) => <div key={title}><h3>{title}</h3><p>{text}</p></div>)}</div>
      </section>
      <section className="wrap split stage-row" data-reveal>
        <div className="phone-stage"><HomePhone /><FilledPhone /></div>
        <div>
          <h2>Take it with you</h2>
          <p>The phone app has the same markets, orders and watchlist as the web platform.</p>
          <ul className="ticks"><li>Open, change and close trades</li><li>Face or fingerprint login</li><li>Deposit and withdraw from the wallet</li><li>Messages when an order fills</li></ul>
        </div>
      </section>
      <Closing title="See it with practice money" text="The demo account runs on the same platform with a $10,000 practice balance." />
    </>
  );
}
