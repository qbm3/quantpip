import Image from "next/image";
import team from "@/public/images/slide-city.webp";
import { Button } from "./Button";

/** The last thing on every page: one clear next step. */
export function Closing({ title = "Ready when you are", text = "Open an account with $50, or take the free demo for as long as you like." }) {
  return (
    <section className="wrap" data-reveal>
      <div className="closing">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
          <div className="actions"><Button href="/open-account" kind="light">Open account</Button><Button href="/contact" kind="quiet">Ask a question</Button></div>
        </div>
        <Image src={team} alt="A woman in a winter coat laughing with her phone in her hands" />
      </div>
    </section>
  );
}
