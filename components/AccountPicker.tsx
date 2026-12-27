"use client";
import { useState } from "react";
import { accountSizes, accountTabs } from "@/lib/site";
import { Button } from "./Button";

const icons: Record<string, string> = {
  forex: "M4 8h13l-4-4M20 16H7l4 4",
  shares: "M4 20V10h4v10M10 20V4h4v16M16 20v-7h4v7",
  indices: "M3 17l6-7 4 4 8-9M15 5h6v6",
  commodities: "M7 6h10l2 6H5zM4 18l1-6h14l1 6z",
  crypto: "M12 2l9 5v10l-9 5-9-5V7zM12 7l4.5 2.5v5L12 17l-4.5-2.5v-5z",
};
const dollars = (n: number) => `$${n.toLocaleString("en-US")}`;
const Yes = () => <svg className="yes" viewBox="0 0 24 24" role="img" aria-label="Yes"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>;

/** Pick a market and a deposit, and the table shows what each account gives you for it. */
export function AccountPicker() {
  const [tab, setTab] = useState(0);
  const [size, setSize] = useState(2);
  const market = accountTabs[tab];
  const deposit = accountSizes[size];
  const largest = dollars(deposit * market.leverage);
  const rawOpen = deposit >= 500;
  const rows: [string, React.ReactNode, React.ReactNode, React.ReactNode][] = [
    [`Spread on ${market.example}`, market.standard, market.standard, market.raw],
    ["Commission", "None", "None", "$3 per lot, each way"],
    ["Leverage", ...(Array(3).fill(`Up to 1:${market.leverage}`) as [string, string, string])],
    ["Largest position", "Practice only", largest, rawOpen ? largest : "Needs $500"],
    ["First deposit", "Free", "From $50", "From $500"],
    ["Web and phone platform", <Yes key="d" />, <Yes key="s" />, <Yes key="r" />],
    ["Balance can't go below zero", <Yes key="d" />, <Yes key="s" />, <Yes key="r" />],
    ["Support, Monday to Friday", <Yes key="d" />, <Yes key="s" />, <Yes key="r" />],
  ];
  return (
    <div className="picker">
      <div className="picker-tabs" role="group" aria-label="What do you want to trade?">
        {accountTabs.map((t, i) => (
          <button key={t.id} type="button" aria-pressed={i === tab} onClick={() => setTab(i)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icons[t.id]} /></svg>
            <b>{t.name}</b><span>{t.line}</span>
          </button>
        ))}
      </div>
      <div className="picker-sizes" role="group" aria-label="How much do you want to deposit?" style={{ "--at": size } as React.CSSProperties}>
        {accountSizes.map((s, i) => <button key={s} type="button" aria-pressed={i === size} onClick={() => setSize(i)}>{dollars(s)}</button>)}
      </div>
      <table>
        <thead><tr><th scope="col"><span className="sr">Feature</span></th><th scope="col">Demo</th><th scope="col">Standard</th><th scope="col">Raw</th></tr></thead>
        <tbody>{rows.map(([label, ...cells]) => <tr key={label}><th scope="row">{label}</th>{cells.map((cell, i) => <td key={i} className="num">{cell}</td>)}</tr>)}</tbody>
      </table>
      <div className="picker-total num" aria-live="polite">
        <p><span>Your deposit</span>{dollars(deposit)}</p>
        <p><span>Largest {market.name.toLowerCase()} position</span>{largest}</p>
      </div>
      <Button href="/open-account" kind="accent">Open account</Button>
      <p className="picker-note">Leverage makes losses bigger as well as gains. You choose how much of it to use.</p>
    </div>
  );
}
