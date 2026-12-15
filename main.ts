// Bitcoin Next Friday: One Number, One Reason
// Basis (checked 2026-12-15): BTC ~$45,370 at 11:28 UTC (Finnhub/Binance),
// down 3.3% on the day after a $43,632 intraday low. US spot BTC ETFs lost
// $289M on Dec 14, a third straight outflow day, $1.09B cumulative in
// December (Farside data reported Dec 15), following the Fed's 25bp hike.
// Next Friday is Dec 25 (Christmas Day): ETF desks closed, thin liquidity,
// so continued pre-holiday redemption selling should weigh more per dollar.
// Call: $42,850, about 5.5% below the Dec 15 print. Revised after run:
// keep the number, tighten reason to fit one line with date explicit.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "BTC Fri Dec 25: $42,850 - spot ETFs lost $289M Dec 14, 3rd outflow day ($1.09B in Dec) after Fed's 25bp hike; thin Christmas liquidity amplifies selling.";

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
