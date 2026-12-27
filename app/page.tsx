import Image from "next/image";
import Link from "next/link";
import { AccountPicker } from "@/components/AccountPicker";
import { Button } from "@/components/Button";
import { Closing } from "@/components/Closing";
import { Faq } from "@/components/Faq";
import { FilledPhone, HomePhone, TradePhone } from "@/components/Phone";
import { Quotes } from "@/components/Quotes";
import { WorldMarkets } from "@/components/WorldMarkets";
import { articles, markets, pickFaqs } from "@/lib/site";
import desk from "@/public/images/desk-woman.webp";
import laptop from "@/public/images/laptop.webp";
import pay from "@/public/images/pay.webp";
import phoneMan from "@/public/images/phone-man.webp";
import support from "@/public/images/support.webp";
import team from "@/public/images/team.webp";

const names = markets.flatMap((m) => m.instruments.map(([symbol, name]) => (m.id === "forex" ? symbol : name)));
const guides = [{ article: articles[0], image: laptop, alt: "A man smiling as he works on a laptop" }, { article: articles[2], image: desk, alt: "A woman wearing headphones, taking notes at her desk by a city window" }, { article: articles[3], image: team, alt: "Three colleagues working around laptops in an open office" }];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <h1>Trade every market from your phone</h1>
          <p className="lead">Currencies, shares, gold and crypto on one simple account. Start with $50, or practise free.</p>
          <div className="actions"><Button href="/open-account">Open account</Button><Button href="/open-account" kind="quiet">Try the demo</Button></div>
        </div>
        <div className="hero-phones">
          <svg viewBox="0 0 1400 420" preserveAspectRatio="none" aria-hidden="true"><path d="M0 300L190 120L360 260L520 60L880 210L1040 40L1210 190L1400 30" vectorEffect="non-scaling-stroke" /></svg>
          <HomePhone className="hero-left" /><FilledPhone className="hero-right" /><TradePhone className="hero-middle" />
        </div>
      </section>

      <WorldMarkets />

      <section className="wrap block">
        <div className="heading"><h2>Simple on purpose</h2><p>You see the price, the cost and the risk on one screen. Then you decide.</p></div>
        <div className="bento" data-reveal>
          <div className="tile tile-cost"><div><h3>The cost comes first</h3><p>Every order shows what you pay in dollars before you confirm it.</p></div><TradePhone /></div>
          <div className="tile tile-photo"><Image src={pay} alt="A hand holding a phone with a bank card on the screen" /><div><h3>Pay in your way</h3><p>Card, bank transfer or e-wallet, and we don&rsquo;t add a fee.</p></div></div>
          <div className="tile tile-names dark">
            <div className="names" aria-hidden="true">{[0, 1, 2].map((row) => <div key={row} data-row={row}>{[0, 1].map((copy) => <ul key={copy}>{names.filter((_, i) => i % 3 === row).map((n) => <li key={n}>{n}</li>)}</ul>)}</div>)}</div>
            <div><h3>{names.length} markets to choose from</h3><p>Search one, add it to your watchlist and set an alert.</p></div>
          </div>
          <div className="tile tile-photo"><Image src={support} alt="A woman wearing headphones, smiling over her shoulder" /><div><h3>Real people answer</h3><p>Call or write from Monday to Friday, at any hour.</p></div></div>
        </div>
      </section>

      <section className="soft">
        <div className="wrap block">
          <div className="center"><h2>Choose what you trade and what you start with</h2><p>Pick a market and a deposit to compare the three accounts.</p></div>
          <AccountPicker />
        </div>
      </section>

      <section className="wrap split block" data-reveal>
        <Image src={phoneMan} alt="A man in a suit looking at his phone outside a glass building" />
        <div>
          <h2>Your money is looked after</h2>
          <p>Trading has enough risk in it. Where your money sits shouldn&rsquo;t add more.</p>
          <dl className="pair">
            <div><dt>Separate accounts</dt><dd>Client money is kept in different bank accounts from ours.</dd></div>
            <div><dt>A floor at zero</dt><dd>If a fast market takes your balance below zero, we set it back.</dd></div>
          </dl>
          <Button href="/about">More about us</Button>
        </div>
      </section>

      <section className="pocket dark">
        <div className="wrap" data-reveal>
          <div>
            <h2>Leave the desk, keep the trade</h2>
            <p>Open, change and close positions from your phone. Everything matches what you see on your computer.</p>
            <div className="actions"><Button href="/platform">See the platform</Button></div>
          </div>
          <div className="pocket-phones"><FilledPhone /><HomePhone /></div>
        </div>
      </section>

      <section className="wrap block">
        <div className="center"><h2>What clients say</h2><p>From people who trade a little and people who trade a lot.</p></div>
        <Quotes />
      </section>

      <section className="wrap guides-home" data-reveal>
        <div className="heading"><h2>Learn it before you trade it</h2><p>Short guides in plain English. <Link className="more" href="/learn">See all guides</Link></p></div>
        <ul className="cards">
          {guides.map(({ article, image, alt }) => (
            <li key={article.slug}><Link href={`/learn/${article.slug}`}><span className="cards-photo"><Image src={image} alt={alt} /></span><h3>{article.title}</h3><p>{article.summary}</p></Link></li>
          ))}
        </ul>
      </section>

      <section className="soft">
        <div className="wrap block faq-home" data-reveal>
          <div className="center"><h2>Questions and answers</h2><p>Yours isn&rsquo;t here? Look on the <Link className="more" href="/help">help page</Link>.</p></div>
          <Faq items={pickFaqs(0, 1, 2, 3, 6, 7)} />
        </div>
      </section>

      <Closing />
    </>
  );
}
