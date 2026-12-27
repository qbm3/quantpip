import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/Button";
import { Closing } from "@/components/Closing";
import { Faq } from "@/components/Faq";
import { Rail } from "@/components/rail/Rail";
import { DeskScreen } from "@/components/Screen";
import { marketArt } from "@/lib/art";
import { accounts, articles, markets, pickFaqs, quotes, steps } from "@/lib/site";
import lock from "@/public/images/safety.webp";

const facts = [
  ["$50", "opens a Standard account"],
  ["0.1 pips", "lowest spread on EUR/USD, Raw account"],
  ["5 markets", "on one login and one balance"],
  ["$0", "added to deposits and withdrawals"],
];

const safety = [
  ["Kept apart", "Client money sits in separate bank accounts from the money we run the company on."],
  ["Never below zero", "If a fast market takes your balance under zero, we set it back to zero."],
  ["Two-step login", "A code from your phone is needed for every new device and every withdrawal."],
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <Rail />
        <div className="wrap hero-copy">
          <h1>Trade the world&rsquo;s markets from one account</h1>
          <p>Currencies, shares, indices, commodities and crypto. Start with $50, or practise for free.</p>
          <div className="actions"><Button href="/open-account">Open account</Button><Button href="/open-account" kind="quiet">Try the demo</Button></div>
        </div>
      </section>

      <section className="wrap facts" aria-label="Quantpip in numbers">
        <dl>{facts.map(([value, label]) => <div key={value}><dt>{label}</dt><dd className="num">{value}</dd></div>)}</dl>
      </section>

      <section className="wrap block">
        <div className="heading" data-reveal>
          <h2>Five markets, one balance</h2>
          <p>Move between them without opening another account or changing platform.</p>
        </div>
        <ul className="market-grid">
          {markets.map((market) => (
            <li key={market.id} data-reveal>
              <Link href={`/markets/${market.id}`} className="market-card">
                <div><h3>{market.name}</h3><p>{market.short}</p><span className="more">See {market.name.toLowerCase()}</span></div>
                <Image src={marketArt[market.id]} alt="" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="band">
        <div className="wrap split split-wide" data-reveal>
          <div>
            <h2>Everything you need on one screen</h2>
            <p>Your watchlist, chart and order sit side by side. You see the cost of a trade in dollars before you place it.</p>
            <ul className="ticks"><li>Runs in your browser, with nothing to install</li><li>Stop loss and take profit in the same order</li><li>The same watchlist on your phone</li></ul>
            <Button href="/platform" kind="quiet">See the platform</Button>
          </div>
          <DeskScreen />
        </div>
      </section>

      <section className="wrap block">
        <div className="heading" data-reveal>
          <h2>Two ways to pay for a trade</h2>
          <p>Pay through the spread, or take a tighter spread and a fixed commission.</p>
        </div>
        <div className="account-pair" data-reveal>
          {accounts.slice(1).map((account) => (
            <article key={account.id} className="account-card" data-id={account.id}>
              <h3>{account.name}</h3>
              <p>{account.line}</p>
              <dl>
                <div><dt>Spread</dt><dd>{account.spread}</dd></div>
                <div><dt>Commission</dt><dd>{account.commission}</dd></div>
                <div><dt>First deposit</dt><dd>{account.deposit}</dd></div>
              </dl>
              <Button href="/open-account" kind={account.id === "raw" ? "light" : "main"}>{account.action}</Button>
            </article>
          ))}
        </div>
        <p className="after">Not ready to use real money? <Link href="/open-account">Start with a free demo account</Link> and a $10,000 practice balance.</p>
      </section>

      <section className="wrap split block" data-reveal>
        <Image src={lock} alt="" className="art" />
        <div>
          <h2>Your money stays yours</h2>
          <dl className="points">{safety.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
        </div>
      </section>

      <section className="band">
        <div className="wrap" data-reveal>
          <h2>From sign-up to first trade</h2>
          <ol className="track">{steps.map((step) => <li key={step.title}><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol>
        </div>
      </section>

      <section className="wrap split block split-top" data-reveal>
        <div>
          <h2>Learn before you trade</h2>
          <p className="lead">Short guides in plain English, with worked examples.</p>
          <Button href="/learn" kind="quiet">See all guides</Button>
        </div>
        <ul className="guides">{articles.map((a) => <li key={a.slug}><Link href={`/learn/${a.slug}`}><h3>{a.title}</h3><p>{a.summary}</p><span>{a.minutes} min read</span></Link></li>)}</ul>
      </section>

      <section className="wrap" data-reveal>
        <h2>What clients say</h2>
        <ul className="quotes">
          {quotes.map((quote) => <li key={quote.name}><figure><blockquote>{quote.text}</blockquote><figcaption><b>{quote.name}</b>{quote.detail}</figcaption></figure></li>)}
        </ul>
      </section>

      <section className="wrap split block split-top" data-reveal>
        <div>
          <h2>Questions people ask first</h2>
          <p className="lead">Can&rsquo;t find yours? Our team answers from Monday to Friday, day and night.</p>
          <Button href="/contact" kind="quiet">Contact us</Button>
        </div>
        <Faq items={pickFaqs(0, 1, 3, 6, 7, 8)} />
      </section>

      <Closing />
    </>
  );
}
