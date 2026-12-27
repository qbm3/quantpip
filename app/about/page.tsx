import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/Button";
import { Closing } from "@/components/Closing";
import { PageTop } from "@/components/PageTop";
import support from "@/public/images/support.webp";
import team from "@/public/images/team.webp";

export const metadata: Metadata = { title: "About us", description: "Quantpip is an online broker that keeps trading simple: one account, clear costs and people who answer." };

const promises = [
  ["You see the cost first", "Every order shows its cost in dollars before you confirm it."],
  ["You can leave whenever you want", "There is no lock-in period and no fee to close an account."],
  ["You talk to a person", "Our support team trades on the same platform you do."],
];

export default function About() {
  return (
    <>
      <PageTop title="A broker that keeps it simple" text="Quantpip gives you one account for currencies, shares, indices, commodities and crypto, with the costs written in plain numbers." image={team} alt="A team talking over coffee in a bright office" />
      <section className="wrap split block" data-reveal>
        <Image src={support} alt="A support specialist smiling at her laptop in a busy office" />
        <div>
          <h2>What you can expect from us</h2>
          <dl className="points">{promises.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
          <Button href="/contact" kind="quiet">Contact us</Button>
        </div>
      </section>
      <Closing />
    </>
  );
}
