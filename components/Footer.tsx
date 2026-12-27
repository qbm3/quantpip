import Link from "next/link";
import { company, footerLinks, riskLine } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo />
            <p>{company.address}<br />{company.phone}<br />{company.email}</p>
          </div>
          {footerLinks.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2>{group.title}</h2>
              <ul>{group.links.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
            </nav>
          ))}
        </div>
        <div className="footer-end">
          <p>{riskLine}</p>
          <p>© 2026 {company.legalName}. {company.sampleNote}</p>
        </div>
      </div>
    </footer>
  );
}
