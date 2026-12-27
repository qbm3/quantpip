import type { Metadata } from "next";
import { Rethink_Sans } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Reveal } from "@/components/Reveal";
import { Ticker } from "@/components/Ticker";
import "./base.css";
import "./site.css";

const font = Rethink_Sans({ subsets: ["latin"], variable: "--font" });

export const metadata: Metadata = {
  title: { default: "Quantpip | Start trading with $50", template: "%s | Quantpip" },
  description: "Trade currencies, shares, gold and crypto on one simple platform. Start with $50 or practise free.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={font.variable}>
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
