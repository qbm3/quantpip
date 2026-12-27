import type { Metadata } from "next";
import { Funnel_Display, Funnel_Sans } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Reveal } from "@/components/Reveal";
import { Ticker } from "@/components/Ticker";
import "./base.css";
import "./site.css";

const display = Funnel_Display({ subsets: ["latin"], variable: "--font-display" });
const text = Funnel_Sans({ subsets: ["latin"], variable: "--font-text" });

export const metadata: Metadata = {
  title: { default: "Quantpip | Trade the world's markets from one account", template: "%s | Quantpip" },
  description: "Trade currencies, shares, indices, commodities and crypto from one account. Start with $50 or practise free.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`}>
      <body>
        <a className="skip" href="#content">Skip to content</a>
        <Ticker />
        <Header />
        <main id="content">{children}</main>
        <Footer />
        <Reveal />
      </body>
    </html>
  );
}
