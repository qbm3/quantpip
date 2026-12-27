import type { Metadata } from "next";
import { PageTop } from "@/components/PageTop";
import { legal } from "@/lib/site";

type Slug = keyof typeof legal;
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(legal).map((slug) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: legal[(await params).slug as Slug].title };
}

export default async function LegalPage({ params }: Props) {
  const page = legal[(await params).slug as Slug];
  return (
    <>
      <PageTop title={page.title} text={page.intro} />
      <div className="wrap block"><div className="prose">{page.body.map((part) => <section key={part.heading}><h2>{part.heading}</h2><p>{part.text}</p></section>)}</div></div>
    </>
  );
}
