import Link from "next/link";
import { walk } from "@/lib/chart";
import { markets } from "@/lib/site";
import { Globe } from "./Globe";

const values = walk(77, 27, 1.1);

/** The dark section: every market in a row, above a globe with a chart rising from its horizon. */
export function WorldMarkets() {
  return (
    <section className="world dark">
      <div className="wrap world-copy">
        <h2>The world&rsquo;s markets on one platform</h2>
        <p>One login and one balance for everything below.</p>
        <ul>
          {markets.map((market) => (
            <li key={market.id}>
              <Link href={`/markets/${market.id}`}>
                <h3>{market.name}</h3>
                <p>{market.instruments.slice(0, 3).map(([symbol, name]) => (market.id === "forex" ? symbol : name)).join(", ")}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="world-stage" data-reveal>
        <svg viewBox="0 0 1300 420" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
          <defs>
            {/* Small squares, so the candles look like they are made of light. */}
            <pattern id="led-up" width="5" height="5" patternUnits="userSpaceOnUse"><rect width="3.6" height="3.6" fill="#a9f7cd" /></pattern>
            <pattern id="led-down" width="5" height="5" patternUnits="userSpaceOnUse"><rect width="3.6" height="3.6" fill="#3f7d61" /></pattern>
          </defs>
          {values.slice(1).map((close, i) => {
            const open = values[i];
            const y = (v: number) => 360 - v * 190 - (i / 26) * 20;
            const top = y(Math.max(open, close));
            const tall = Math.max(16, Math.abs(y(open) - y(close)) * 1.5);
            const kind = close < open ? "led-down" : "led-up";
            return (
              <g key={i} className={kind} style={{ "--i": i } as React.CSSProperties}>
                <rect x={i * 48 + 33} y={top - 22 - (i % 4) * 6} width="1.6" height={tall + 44 + (i % 3) * 10} fill="currentColor" opacity="0.55" />
                <rect x={i * 48 + 24} y={top} width="20" height={tall} fill={`url(#${kind})`} />
              </g>
            );
          })}
        </svg>
        <Globe />
      </div>
    </section>
  );
}
