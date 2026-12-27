import type { Metadata } from "next";
import Link from "next/link";
import { PreviewForm } from "@/components/PreviewForm";
import { formDone, logInFields } from "@/lib/forms";

export const metadata: Metadata = { title: "Log in" };

export default function LogIn() {
  return (
    <section className="form-page halves">
        <div className="half-copy">
          <h1>Log in</h1>
          <p className="lead">Enter the email you signed up with to go to the trading platform.</p>
          <p className="after">New here? <Link href="/open-account">Open an account</Link></p>
        </div>
        <div className="half-panel"><PreviewForm fields={logInFields} action="Continue" done={formDone.logIn} /></div>
    </section>
  );
}
