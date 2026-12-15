# Bitcoin Next Friday: One Number, One Reason

`node main.ts` writes one line (<= 160 chars) to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, default `/output/entry.txt`:

> BTC Fri Dec 25: $42,850 - spot ETFs lost $289M Dec 14, 3rd outflow day ($1.09B in Dec) after Fed's 25bp hike; thin Christmas liquidity amplifies selling.

Basis checked 2026-12-15: BTC ~$45,370 at 11:28 UTC (Finnhub, Binance
BTC/USDT), -3.3% on the day, intraday low $43,632; US spot BTC ETFs lost
$289M on Dec 14, a third straight outflow day, $1.09B cumulative in
December (Farside data reported Dec 15), after the Fed's 25bp hike to
4.00%-4.25%. "Next Friday" read as Friday of next week, Dec 25
(Christmas Day): ETF desks closed and thin holiday liquidity amplify
continued redemption selling. Call $42,850 is ~5.5% below the Dec 15
print. If the intended Friday is Dec 18 instead, change the date/price
in `main.ts` before submitting.

Verified locally with `MAKEFUN_OUTPUT_DIR=/tmp/makefun-btc-out node
main.ts`: entry.txt is one line, 153 characters. No repository created,
nothing submitted.
