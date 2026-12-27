import { Button } from "./Button";

/** The last thing on every page: one clear next step. */
export function Closing({ title = "Make your first trade this week", text = "Sign up today and use the demo while we check your documents." }) {
  return (
    <section className="closing">
      <div className="wrap" data-reveal>
        <h2>{title}</h2>
        <div><p>{text}</p><div className="actions"><Button href="/open-account">Open account</Button><Button href="/accounts" kind="quiet">Compare accounts</Button></div></div>
      </div>
    </section>
  );
}
