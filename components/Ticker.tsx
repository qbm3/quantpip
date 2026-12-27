// Any symbol from tradingview.com works here, written as EXCHANGE:SYMBOL.
const symbols = [
  { proName: "FX:EURUSD", title: "EUR/USD" },
  { proName: "FX:GBPUSD", title: "GBP/USD" },
  { proName: "CMCMARKETS:GOLD", title: "Gold" },
  { proName: "FOREXCOM:SPXUSD", title: "US 500" },
  { proName: "FOREXCOM:NSXUSD", title: "US 100" },
  { proName: "NASDAQ:AAPL", title: "Apple" },
  { proName: "NASDAQ:NVDA", title: "Nvidia" },
  { proName: "NASDAQ:TSLA", title: "Tesla" },
  { proName: "BITSTAMP:BTCUSD", title: "Bitcoin" },
  { proName: "BITSTAMP:ETHUSD", title: "Ethereum" },
];

const settings = { symbols, showSymbolLogo: true, isTransparent: true, displayMode: "regular", colorTheme: "light", width: "100%", height: 46 };
const src = `https://www.tradingview-widget.com/embed-widget/ticker-tape/?locale=en#${encodeURIComponent(JSON.stringify(settings))}`;

/** Live prices from TradingView, in the same frame that their own embed script creates. */
export function Ticker() {
  return (
    <div role="region" aria-label="Live market prices" className="ticker">
      <iframe src={src} title="Live prices from TradingView" />
    </div>
  );
}
