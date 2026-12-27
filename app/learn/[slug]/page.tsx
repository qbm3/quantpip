import type { Metadata } from "next";
import Link from "next/link";
import { Closing } from "@/components/Closing";
import { articles } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => articles.map(({ slug }) => ({ slug }));
const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return articles.find((a) => a.slug === slug)!;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await find(params);
  return { title: article.title, description: article.summary };
}

export default async function ArticlePage({ params }: Props) {
  const article = await find(params);
  const next = articles[(articles.indexOf(article) + 1) % articles.length];
  return (
    <>
      <article>
        <header className="page-top" data-image="false">
          <div className="wrap">
            <Link className="crumb" href="/learn">All guides</Link>
            <h1>{article.title}</h1>
            <p className="lead">{article.summary} {article.minutes} minutes to read.</p>
          </div>
        </header>
        <div className="wrap block">
          <div className="prose">
            {article.body.map((part) => <section key={part.heading}><h2>{part.heading}</h2>{part.text.map((t) => <p key={t}>{t}</p>)}</section>)}
            <p style={{ marginTop: 48 }}>Read next: <Link href={`/learn/${next.slug}`}>{next.title}</Link></p>
          </div>
        </div>
      </article>
      <Closing title="Try it without risk" text="Practise what you just read on the free demo account." />
    </>
  );
}
