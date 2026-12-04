# Bitcoin Price Call: One Number, One Case

A single short BTC/USD forecast for **21:00 WIB (14:00 UTC), 5 December 2026**,
written by `main.ts` to `/output/entry.txt`.

## The call

Bitcoin **$54,120** at the target hour: a partial bounce after the 3 December
leverage flush ($59.5k → $50.7k, $2.64B liquidated on the US quantum-encryption
warning). With forced sellers gone and spot holding near $52.5k, a 38.2%
retracement of that drop lands at $54,120. The call is wrong if BTC loses
$50,730, the low since August 2024.

## Run

```sh
node main.ts
```

Requires Node 22 or later (TypeScript runs natively). The program writes one
UTF-8 text of 1–280 characters to `/output/entry.txt` and nothing else.
