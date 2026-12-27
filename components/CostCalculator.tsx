"use client";
import { useState } from "react";

// The same sample terms as lib/site.ts, for EUR/USD, where one pip on one lot is worth $10.
const terms = { standard: { name: "Standard", pips: 1, commission: 0 }, raw: { name: "Raw", pips: 0.1, commission: 6 } };
type Account = keyof typeof terms;
const money = (n: number) => `$${n.toFixed(2)}`;

export function CostCalculator() {
  const [account, setAccount] = useState<Account>("standard");
  const [lots, setLots] = useState(0.5);
  const { pips, commission } = terms[account];
  const spreadCost = pips * 10 * lots;
  const commissionCost = commission * lots;

  return (
    <div className="calculator">
      <div className="switch" role="group" aria-label="Account">
        {(Object.keys(terms) as Account[]).map((id) => <button key={id} type="button" aria-pressed={account === id} onClick={() => setAccount(id)}>{terms[id].name}</button>)}
        <i data-at={account} aria-hidden="true" />
      </div>
      <label>
        <span>Trade size <b className="num">{Math.round(lots * 100_000).toLocaleString("en-US")} EUR</b></span>
        <input type="range" min="0.05" max="2" step="0.05" value={lots} onChange={(e) => setLots(Number(e.target.value))} aria-valuetext={`${lots} lots`} style={{ "--fill": `${((lots - 0.05) / 1.95) * 100}%` } as React.CSSProperties} />
      </label>
      <output>
        <span><span>Spread, {pips.toFixed(1)} pips</span><b className="num">{money(spreadCost)}</b></span>
        <span><span>Commission, in and out</span><b className="num">{money(commissionCost)}</b></span>
        <span className="total"><span>You pay</span><b className="num">{money(spreadCost + commissionCost)}</b></span>
      </output>
    </div>
  );
}
