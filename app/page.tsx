import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/Button";
import { Closing } from "@/components/Closing";
import { Faq } from "@/components/Faq";
import { PricePanel } from "@/components/PricePanel";
import { DeskScreen } from "@/components/Screen";
import { articles, markets, pickFaqs } from "@/lib/site";
import desk from "@/public/images/desk-woman.webp";
import pay from "@/public/images/pay.webp";
import phoneMan from "@/public/images/phone-man.webp";
import street from "@/public/images/street.webp";
import support from "@/public/images/support.webp";
import team from "@/public/images/team.webp";

const start = [
  { title: "Sign up", text: "Tell us who you are and send a photo of your ID. The demo is ready while we check it.", image: phoneMan, alt: "A man in a suit looking at his phone outside a glass building" },
  { title: "Deposit", text: "Pay in from $50 by card, bank transfer or e-wallet. We don't add a fee.", image: pay, alt: "A hand holding a phone with a bank card on the screen" },
  { title: "Trade", text: "Choose a market and a size, set your stop loss, and place the order.", image: street, alt: "A man checking his phone in front of a silver caravan" },
];

const reasons = [
  ["Costs in dollars", "Every order shows what you will pay before you confirm it."],
  ["Separate accounts", "Client money is kept in different bank accounts from ours."],
  ["A floor at zero", "If a fast market takes your balance below zero, we set it back."],
];

export default function Home() {
  return (
    <>
      <section className="halves hero">
        <div className="half-copy">
          <h1>One account for every market</h1>
          <p className="lead">Trade currencies, shares, gold and crypto from $50, and see what each trade costs before you place it.</p>
          <div className="actions"><Button href="/open-account">Open account</Button><Button href="/open-account" kind="quiet">Try the demo</Button></div>
        </div>
        <div className="half-panel"><PricePanel /></div>
      </section>

      <section className="wrap block">
        <h2>What you can trade</h2>
        <ul className="market-list" data-reveal>
          {markets.map((market) => (
            <li key={market.id}>
              <Link href={`/markets/${market.id}`}>
                <h3>{market.name}</h3>
                <p>{market.instruments.slice(0, 4).map(([, name]) => name.split(" / ")[0]).filter((n, i, all) => all.indexOf(n) === i).join(", ")}</p>
                <span>{market.spread}</span>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="start" aria-label="How to start">
        {start.map((item, i) => (
          <div className="halves start-row" key={item.title} data-tone={i} data-reveal>
            <div className="half-copy"><h2>{item.title}</h2><p>{item.text}</p></div>
            <Image className="half-photo" src={item.image} alt={item.alt} />
          </div>
        ))}
      </section>

      <section className="wrap block" data-reveal>
        <div className="heading"><h2>A platform you can read at a glance</h2><div><p>Prices on the left, the chart in the middle, your order on the right. It opens in any browser.</p><Link className="more" href="/platform">See the platform</Link></div></div>
        <DeskScreen />
      </section>

      <section className="band">
        <div className="wrap split" data-reveal>
          <div><h2>Two prices for the same trade</h2><p>What it costs to open and close one lot of EUR/USD. Choose the account that suits how often you trade.</p><Button href="/accounts" kind="quiet">Compare accounts</Button></div>
          <dl className="versus">
            <div><dt>Standard</dt><dd className="num">$10</dd><dd>1.0 pip spread, no commission. Opens with $50.</dd></div>
            <div><dt>Raw</dt><dd className="num">$7</dd><dd>0.1 pip spread plus $6 commission. Opens with $500.</dd></div>
          </dl>
        </div>
      </section>

      <section className="wrap split block" data-reveal>
        <Image src={team} alt="Three colleagues working around laptops in an open office" />
        <div><h2>What you get with us</h2><dl className="points">{reasons.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl></div>
      </section>

      <section className="halves support" data-reveal>
        <Image className="half-photo" src={support} alt="A woman wearing headphones, smiling over her shoulder" />
        <div className="half-copy"><h2>Real people, day and night</h2><p>Call or write to us from Monday to Friday, at any hour.</p><div className="actions"><Button href="/contact">Contact us</Button></div></div>
      </section>

      <section className="wrap split block" data-reveal>
        <div><h2>Start with the basics</h2><ul className="guides">{articles.map((a) => <li key={a.slug}><Link href={`/learn/${a.slug}`}><h3>{a.title}</h3><span>{a.minutes} min</span></Link></li>)}</ul></div>
        <Image src={desk} alt="A woman wearing headphones, taking notes at her desk by a city window" />
      </section>

      <section className="band">
        <div className="wrap" data-reveal>
          <div className="heading"><h2>Questions and answers</h2><div><p>The ones we hear most.</p><Link className="more" href="/help">See all answers</Link></div></div>
          <div className="faq-pair"><Faq items={pickFaqs(0, 1, 2)} /><Faq items={pickFaqs(3, 6, 7)} startOpen={null} /></div>
        </div>
      </section>

      <Closing />
    </>
  );
}
