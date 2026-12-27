import Image from "next/image";
import { quotes } from "@/lib/site";
import street from "@/public/images/street.webp";
import yellow from "@/public/images/yellow.webp";

const Quote = ({ at }: { at: number }) => (
  <figure className="quote" data-tone={at % 3}>
    <blockquote>{quotes[at].text}</blockquote>
    <figcaption><b>{quotes[at].name}</b>{quotes[at].detail}</figcaption>
  </figure>
);

/** Client quotes in a wall. The photos sit between them and do not show the people quoted. */
export function Quotes() {
  return (
    <div className="quotes" data-reveal>
      <div><Quote at={0} /><Quote at={1} /></div>
      <div><Image src={street} alt="A man checking his phone in front of a silver caravan" /><Quote at={2} /></div>
      <div><Quote at={3} /><Quote at={4} /></div>
      <div><Quote at={5} /><Image src={yellow} alt="A woman in a yellow raincoat and headscarf at sunset" /></div>
    </div>
  );
}
