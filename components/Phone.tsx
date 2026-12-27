import { linePath, walk } from "@/lib/chart";
import { marks } from "@/lib/icons";
import "./phone.css";

/* Trading screens inside phones, drawn in code so they stay sharp. Every size is in em: set font-size on .ph to scale one. */

const list: { id: string; name: string; price: string; change: number; seed: number }[] = [
  { id: "AAPL", name: "Apple", price: "227.48", change: -0.36, seed: 35 },
  { id: "BTC", name: "Bitcoin", price: "96,240", change: 1.92, seed: 52 },
  { id: "EUR", name: "EUR/USD", price: "1.0852", change: 0.24, seed: 11 },
  { id: "XAU", name: "Gold", price: "2,641.30", change: 0.81, seed: 27 },
];

function Mark({ id }: { id: string }) {
  const path = marks[id as keyof typeof marks];
  return <i className="ph-mark" data-id={id}>{path ? <svg viewBox="0 0 24 24"><path d={path} /></svg> : id === "EUR" ? "€" : "Au"}</i>;
}

const Change = ({ value }: { value: number }) => <em className={value < 0 ? "down" : "up"}>{value < 0 ? "−" : "+"}{Math.abs(value).toFixed(2)}%</em>;

function Frame({ tone = "light", label, children, className = "" }: { tone?: "light" | "dark"; label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`ph ${className}`} data-tone={tone} role="img" aria-label={label}>
      <div className="ph-glass num" aria-hidden="true">
        <div className="ph-bar"><b>9:41</b><i /><span /></div>
        {children}
      </div>
    </div>
  );
}

function Tabs({ at }: { at: number }) {
  return <div className="ph-tabs">{["Home", "Markets", "Trade", "Wallet"].map((t, i) => <span key={t} data-on={i === at}>{t}</span>)}</div>;
}

export function HomePhone({ className }: { className?: string }) {
  return (
    <Frame className={className} label="The Quantpip home screen on a phone: balance, today's change and a watchlist">
      <div className="ph-card ph-balance">
        <small>Balance</small>
        <strong>$4,218.60</strong>
        <em className="up">+$86.20 today</em>
        <svg viewBox="0 0 260 70" preserveAspectRatio="none"><path d={linePath(walk(14, 40, 0.8), 260, 70)} /></svg>
        <div className="ph-pair"><b data-main>Deposit</b><b>Withdraw</b></div>
      </div>
      <div className="ph-head"><b>Watchlist</b><small>Edit</small></div>
      <ul>
        {list.map((row) => (
          <li key={row.id}>
            <Mark id={row.id} /><b>{row.name}</b>
            <svg viewBox="0 0 50 20" data-down={row.change < 0}><path d={linePath(walk(row.seed, 14, row.change * 2), 50, 20, 2)} /></svg>
            <span><b>{row.price}</b><Change value={row.change} /></span>
          </li>
        ))}
      </ul>
      <Tabs at={0} />
    </Frame>
  );
}

export function TradePhone({ className }: { className?: string }) {
  const values = walk(21, 23, 0.9);
  const y = (v: number) => 128 - v * 108;
  return (
    <Frame tone="dark" className={className} label="An order screen on a phone: EUR/USD chart with sell and buy buttons">
      <div className="ph-title"><Mark id="EUR" /><span><b>EUR/USD</b><small>Euro / US dollar</small></span></div>
      <div className="ph-price"><strong>1.0852</strong><Change value={0.24} /></div>
      <svg className="ph-candles" viewBox="0 0 264 148">
        {[20, 56, 92, 128].map((v) => <line key={v} x1="0" x2="264" y1={v} y2={v} />)}
        {values.slice(1).map((close, i) => {
          const open = values[i];
          return (
            <g key={i} data-down={close < open}>
              <rect x={i * 12 + 4.5} width="1" y={y(Math.max(open, close)) - 6} height={Math.abs(y(open) - y(close)) + 12} />
              <rect x={i * 12 + 1} width="8" y={y(Math.max(open, close))} height={Math.max(2, Math.abs(y(open) - y(close)))} rx="1" />
            </g>
          );
        })}
      </svg>
      <div className="ph-times">{["1H", "4H", "1D", "1W", "1M"].map((t) => <span key={t} data-on={t === "4H"}>{t}</span>)}</div>
      <dl>
        <div><dt>Size</dt><dd>10,000</dd></div>
        <div><dt>Stop loss</dt><dd>1.0820</dd></div>
        <div><dt>Cost to open</dt><dd>$1.00</dd></div>
      </dl>
      <div className="ph-pair ph-sides"><b>Sell<small>1.0851</small></b><b data-main>Buy<small>1.0852</small></b></div>
    </Frame>
  );
}

export function FilledPhone({ className }: { className?: string }) {
  return (
    <Frame className={className} label="A phone screen confirming that an order for Apple shares was filled">
      <div className="ph-filled">
        <Mark id="AAPL" />
        <b>Order filled</b>
        <strong>10 Apple</strong>
        <small>Bought at $227.48</small>
      </div>
      <dl className="ph-card">
        <div><dt>Value</dt><dd>$2,274.80</dd></div>
        <div><dt>Spread cost</dt><dd>$0.20</dd></div>
        <div><dt>Commission</dt><dd>None</dd></div>
        <div><dt>Stop loss</dt><dd>$219.00</dd></div>
        <div><dt>Take profit</dt><dd>$241.00</dd></div>
      </dl>
      <div className="ph-pair ph-stack"><b data-main>See position</b><b>Set a price alert</b></div>
      <Tabs at={2} />
    </Frame>
  );
}
