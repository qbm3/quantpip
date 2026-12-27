import type { Metadata } from "next";
import { Familjen_Grotesk } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Reveal } from "@/components/Reveal";
import { Ticker } from "@/components/Ticker";
import "./base.css";
import "./site.css";

const font = Familjen_Grotesk({ subsets: ["latin"], variable: "--font" });

export const metadata: Metadata = {
  title: { default: "Quantpip | One account for every market", template: "%s | Quantpip" },
  description: "Trade currencies, shares, gold and crypto from one account, with the cost shown before you trade.",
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
