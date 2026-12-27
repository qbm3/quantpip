import type { Metadata } from "next";
import Link from "next/link";
import { Closing } from "@/components/Closing";
import { PageTop } from "@/components/PageTop";
import { articles } from "@/lib/site";
import desk from "@/public/images/slide-desk.webp";

export const metadata: Metadata = { title: "Learn to trade", description: "Short trading guides in plain English, with worked examples." };

export default function Learn() {
  return (
    <>
      <PageTop title="Learn to trade" text="Four short guides that take you from your first look at a chart to your first order." image={desk} alt="A woman in a denim shirt writing notes beside a laptop" />
      <section className="wrap block split split-top">
        <h2>Read them in this order</h2>
        <ol className="guides">{articles.map((a) => <li key={a.slug}><Link href={`/learn/${a.slug}`}><h3>{a.title}</h3><p>{a.summary}</p><span>{a.minutes} min read</span></Link></li>)}</ol>
      </section>
      <Closing title="Try it without risk" text="Everything in these guides works on the free demo account." />
    </>
  );
}
