"use client";
import { useState } from "react";
import { linePath, walk } from "@/lib/chart";
import { Button } from "./Button";

export type Quote = { tab: string; name: string; sell: string; buy: string; change: number; seed: number };

export const homeQuotes: Quote[] = [
  { tab: "EUR/USD", name: "Euro / US dollar", sell: "1.0851", buy: "1.0852", change: 0.24, seed: 14 },
  { tab: "Gold", name: "Gold, per ounce", sell: "2,641.15", buy: "2,641.30", change: 0.81, seed: 29 },
  { tab: "Apple", name: "Apple share", sell: "227.46", buy: "227.48", change: -0.36, seed: 33 },
  { tab: "Bitcoin", name: "Bitcoin / US dollar", sell: "96,192", buy: "96,240", change: 1.92, seed: 58 },
];

/** A small order panel. The prices and lines are samples; the live ones run in the strip at the top of the page. */
export function PricePanel({ quotes = homeQuotes }: { quotes?: Quote[] }) {
  const [at, setAt] = useState(0);
  const quote = quotes[at];
  const line = linePath(walk(quote.seed, 60, quote.change * 0.7), 520, 200, 12);
  return (
    <div className="price-panel">
      {quotes.length > 1 && (
        <div className="price-tabs" role="group" aria-label="Choose a market">
          {quotes.map((q, i) => <button key={q.tab} type="button" aria-pressed={i === at} onClick={() => setAt(i)}>{q.tab}</button>)}
        </div>
      )}
      <div className="price-head">
        <p>{quote.name}</p>
        <p className="price-now num">{quote.buy}<span className={quote.change < 0 ? "down" : "up"}>{quote.change < 0 ? "−" : "+"}{Math.abs(quote.change).toFixed(2)}% today</span></p>
      </div>
      {/* A new key makes the line draw itself again for each market. */}
      <svg key={quote.tab} viewBox="0 0 520 200" className="price-line-chart" preserveAspectRatio="none" role="img" aria-label={`Sample chart for ${quote.name}`}>
        {[40, 80, 120, 160].map((y) => <line key={y} x1="0" x2="520" y1={y} y2={y} />)}
        <path className="fill" d={`${line}L520 200L0 200Z`} />
        <path className="line" d={line} vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="price-actions">
        <Button href="/open-account" kind="quiet">Sell <b className="num">{quote.sell}</b></Button>
        <Button href="/open-account">Buy <b className="num">{quote.buy}</b></Button>
      </div>
      <p className="price-note">Sample prices</p>
    </div>
  );
}
