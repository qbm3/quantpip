import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/Button";
import { Carousel, type Slide } from "@/components/Carousel";
import { Closing } from "@/components/Closing";
import { CostCalculator } from "@/components/CostCalculator";
import { Faq } from "@/components/Faq";
import { PhoneScreen } from "@/components/Screen";
import { StepPicker } from "@/components/StepPicker";
import { marketAlt, marketArt } from "@/lib/art";
import { articles, markets, pickFaqs, quotes } from "@/lib/site";
import laptop from "@/public/images/laptop.webp";
import city from "@/public/images/slide-city.webp";
import desk from "@/public/images/slide-desk.webp";
import homePhoto from "@/public/images/slide-home.webp";
import support from "@/public/images/support.webp";

const slides: Slide[] = [
  { title: "Start trading with $50", text: "Currencies, shares, gold and crypto on one simple platform.", action: "Open account", href: "/open-account", image: homePhoto, alt: "A man smiling at his laptop at home" },
  { title: "Practise free, wherever you are", text: "The demo account gives you $10,000 in practice money and real market prices.", action: "Try the demo", href: "/open-account", image: city, alt: "A woman in a winter coat laughing with her phone in her hands" },
  { title: "Learn the basics before you begin", text: "Four short guides explain pips, charts and stop losses with worked examples.", action: "Read the guides", href: "/learn", image: desk, alt: "A woman in a denim shirt writing notes beside a laptop" },
];

const promises = [
  ["Client money is kept apart", "It sits in separate bank accounts from our own."],
  ["You can't go below zero", "If a fast market overshoots, we reset your balance to zero."],
  ["Withdraw whenever you like", "We don't add a fee, and money goes back the way it came."],
];

export default function Home() {
  return (
    <>
      <div className="wrap wrap-wide"><Carousel slides={slides} /></div>

      <section className="wrap block">
        <div className="heading"><h2>What would you like to trade?</h2><Link className="more" href="/markets">See all markets</Link></div>
        <ul className="market-row" data-reveal>
          {markets.map((market) => (
            <li key={market.id}>
              <Link href={`/markets/${market.id}`}>
                <span className="frame"><Image src={marketArt[market.id]} alt={marketAlt[market.id]} /></span>
                <h3>{market.name}</h3>
                <p>{market.short}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap" data-reveal>
        <div className="panel split">
          <div>
            <h2>Know the cost before you trade</h2>
            <p>Move the slider to see what a EUR/USD trade costs to open and close on each account.</p>
            <Button href="/accounts" kind="quiet">Compare accounts</Button>
          </div>
          <CostCalculator />
        </div>
      </section>

      <section className="wrap split block" data-reveal>
        <Image src={laptop} alt="A man using a laptop beside a tall house plant" />
        <div><h2>Four steps to your first trade</h2><StepPicker /></div>
      </section>

      <section className="wrap promises" data-reveal>
        <h2>Built to protect you</h2>
        <dl>{promises.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
      </section>

      <section className="wrap split block" data-reveal>
        <div>
          <h2>Your account, in your pocket</h2>
          <p>Check a price, close a trade or withdraw money from your phone. Everything matches what you see on your computer.</p>
          <ul className="ticks"><li>iPhone and Android</li><li>Price alerts you set yourself</li><li>Face or fingerprint login</li></ul>
          <Button href="/platform" kind="quiet">See the platform</Button>
        </div>
        <div className="phone-stage"><PhoneScreen /></div>
      </section>

      <section className="wrap" data-reveal>
        <div className="support">
          <Image src={support} alt="A support specialist smiling at her laptop in a busy office" />
          <div><h2>Talk to a person</h2><p>Our team answers from Monday to Friday, day and night. No scripts and no sales calls.</p><Button href="/contact">Contact us</Button></div>
        </div>
      </section>

      <section className="wrap block">
        <div className="heading"><h2>New to trading? Read these first</h2><Link className="more" href="/learn">See all guides</Link></div>
        <ul className="guide-grid" data-reveal>{articles.map((a) => <li key={a.slug}><Link href={`/learn/${a.slug}`}><span>{a.minutes} min read</span><h3>{a.title}</h3><p>{a.summary}</p></Link></li>)}</ul>
      </section>

      <section className="wrap" data-reveal>
        <div className="panel">
          <h2>Heard from our clients</h2>
          <ul className="quotes">
            {quotes.map((quote) => <li key={quote.name}><figure><blockquote>{quote.text}</blockquote><figcaption><b>{quote.name}</b>{quote.detail}</figcaption></figure></li>)}
          </ul>
        </div>
      </section>

      <section className="wrap split split-top block" data-reveal>
        <div><h2>Frequently asked questions</h2><p>The short answers. There are more on the <Link className="more" href="/help">help page</Link>.</p></div>
        <Faq items={pickFaqs(0, 2, 1, 4, 6, 7)} />
      </section>

      <Closing />
    </>
  );
}
