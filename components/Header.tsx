"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/site";
import { Button } from "./Button";
import { Logo } from "./Logo";

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  // Escape closes the phone menu, and the page behind it stays still while it is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  const links = nav.map((item) => (
    <Link key={item.href} href={item.href} aria-current={path.startsWith(item.href) ? "page" : undefined} onClick={() => setOpen(false)}>{item.label}</Link>
  ));

  return (
    <header className="header">
      <div className="wrap header-row">
        <Link href="/" aria-label="Quantpip home" onClick={() => setOpen(false)}><Logo /></Link>
        <nav className="header-nav" aria-label="Main">{links}</nav>
        <div className="header-actions">
          <Link className="header-login" href="/log-in">Log in</Link>
          <Button href="/open-account">Open account</Button>
          <button type="button" className="menu-button" aria-expanded={open} aria-controls="phone-menu" onClick={() => setOpen(!open)}>
            <span className="sr">{open ? "Close menu" : "Open menu"}</span>
            <i aria-hidden="true" /><i aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="phone-menu" id="phone-menu" data-open={open} inert={!open}>
        <nav className="wrap" aria-label="Phone menu">
          {links}
          <Link href="/log-in" onClick={() => setOpen(false)}>Log in</Link>
        </nav>
      </div>
    </header>
  );
}
