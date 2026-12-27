import { linePath, walk } from "@/lib/chart";
import "./screen.css";

const rows: [symbol: string, name: string, price: string, change: number, seed: number][] = [
  ["EUR/USD", "Euro", "1.0852", 0.24, 11],
  ["XAU/USD", "Gold", "2,641.30", 0.81, 27],
  ["AAPL", "Apple", "227.48", -0.36, 35],
  ["US500", "US 500", "5,918.2", 0.42, 48],
  ["BTC/USD", "Bitcoin", "96,240", 1.92, 52],
  ["ETH/USD", "Ethereum", "3,412.6", -0.74, 63],
];

function Change({ value }: { value: number }) {
  return <span className={value < 0 ? "down" : "up"}>{value < 0 ? "−" : "+"}{Math.abs(value).toFixed(2)}%</span>;
}

function Candles({ seed = 21, count = 44, width = 620, height = 300 }) {
  const closes = walk(seed, count + 1, 0.55);
  const wicks = walk(seed + 5, count, 0);
  const y = (v: number) => height - 22 - v * (height - 52);
  const step = width / count;
  const last = closes[count];
  // The scale is placed so that the last candle closes at the price shown above the chart.
  const price = (v: number) => (1.0852 + (v - last) * 0.006).toFixed(4);
  return (
    <svg className="candles" viewBox={`0 0 ${width + 54} ${height}`} role="img" aria-label="Sample price chart, rising over the day">
      {[0, 0.25, 0.5, 0.75, 1].map((v) => (
        <g key={v}>
          <line x1="0" x2={width} y1={y(v)} y2={y(v)} className="grid-line" />
          <text x={width + 10} y={y(v) + 4}>{price(v)}</text>
        </g>
      ))}
      {closes.slice(1).map((close, i) => {
        const open = closes[i];
        const reach = 0.02 + wicks[i] * 0.05;
        const x = i * step + step / 2;
        return (
          <g key={i} className={close < open ? "candle-down" : "candle-up"}>
            <line x1={x} x2={x} y1={y(Math.max(open, close) + reach)} y2={y(Math.min(open, close) - reach)} />
            <rect x={x - step * 0.32} width={step * 0.64} y={y(Math.max(open, close))} height={Math.max(2, Math.abs(y(open) - y(close)))} rx="1" />
          </g>
        );
      })}
      <line x1="0" x2={width} y1={y(last)} y2={y(last)} className="price-line" />
      <rect x={width + 3} y={y(last) - 10} width="51" height="20" rx="3" className="price-tag" />
      <text x={width + 10} y={y(last) + 4} className="price-text">{price(last)}</text>
    </svg>
  );
}

/** The desktop platform, drawn in code so it stays sharp and can follow the site's colors. */
export function DeskScreen() {
  return (
    <div className="desk">
      <div className="desk-list">
        <strong>Watchlist</strong>
        <ul>
          {rows.map(([symbol, , price, change], i) => (
            <li key={symbol} data-active={i === 0}><span>{symbol}</span><span className="num">{price}</span><Change value={change} /></li>
          ))}
        </ul>
      </div>
      <div className="desk-chart">
        <div className="desk-top"><strong>EUR/USD</strong><span className="num">1.0852</span><Change value={0.24} /><span className="desk-times"><i>1h</i><i data-active>4h</i><i>1d</i></span></div>
        <Candles />
      </div>
      <div className="desk-ticket">
        <strong>New order</strong>
        <dl>
          <div><dt>Size</dt><dd className="num">10,000</dd></div>
          <div><dt>Stop loss</dt><dd className="num">1.0820</dd></div>
          <div><dt>Take profit</dt><dd className="num">1.0910</dd></div>
          <div className="plain"><dt>Spread cost</dt><dd className="num">$1.00</dd></div>
        </dl>
        <div className="desk-sides"><span className="side-sell">Sell<b className="num">1.0851</b></span><span className="side-buy">Buy<b className="num">1.0852</b></span></div>
      </div>
    </div>
  );
}

export function PhoneScreen() {
  return (
    <div className="phone">
      <div className="phone-glass">
        <div className="phone-top num"><span>9:41</span><i /></div>
        <p className="phone-label">Balance</p>
        <p className="phone-balance num">$4,218.60</p>
        <svg viewBox="0 0 260 84" className="phone-chart" aria-hidden="true"><path d={linePath(walk(14, 40, 0.8), 260, 84)} /></svg>
        <ul>
          {rows.slice(0, 5).map(([symbol, name, price, change]) => (
            <li key={symbol}><span><b>{symbol}</b>{name}</span><span className="num"><b>{price}</b><Change value={change} /></span></li>
          ))}
        </ul>
      </div>
    </div>
  );
}
