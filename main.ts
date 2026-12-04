// Bitcoin Price Call: One Number, One Case
// Writes one short BTC/USD forecast to /output/entry.txt.
// Target hour: 21:00 WIB (14:00 UTC), 5 December 2026.
import { mkdirSync, writeFileSync } from "node:fs";

const forecast = [
  "Bitcoin $54,120 at 21:00 WIB, 5 Dec 2026.",
  "The $59.5k→$50.7k flush liquidated $2.64B of leverage on the US quantum-encryption warning;",
  "with forced sellers gone, spot holds $52.5k and a 38.2% retracement of the drop lands at $54,120.",
  "Wrong if BTC loses $50,730, the Aug-2024 low.",
].join(" ");

if (forecast.length < 1 || forecast.length > 280) {
  throw new Error(`Forecast must be 1-280 characters, got ${forecast.length}.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", forecast, "utf8");
console.log(`Wrote /output/entry.txt (${forecast.length} characters).`);
