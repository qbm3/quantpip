import Image from "next/image";
import coins from "@/public/images/crypto.webp";
import { Button } from "./Button";

/** The last thing on every page: one clear next step. */
export function Closing({ title = "Open your account today", text = "It takes a few minutes to sign up. You can practise on the demo while we check your documents." }) {
  return (
    <section className="wrap" data-reveal>
      <div className="closing">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
          <div className="actions"><Button href="/open-account" kind="light">Open account</Button><Button href="/accounts" kind="quiet">Compare accounts</Button></div>
        </div>
        <Image src={coins} alt="" />
      </div>
    </section>
  );
}
