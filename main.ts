import { mkdirSync, writeFileSync } from "node:fs";

// --- Market levels (USD) ---
const HIGH_USD = 59558;
const LOW_USD = 50730;
const SPOT_USD = 52500;
const FIB_382 = 0.382;

// --- Derived target: 38.2% Fibonacci retracement of the 3 Dec drop ---
// Drop: 59558 -> 50730 = 8828 points; 38.2% of it = 3372.30, so the raw
// retracement lands at 54102.30. Resistance levels are quoted in $20 steps,
// so round up to the nearest $20: $54,120.
function retracementPrice(high: number, low: number, ratio: number): number {
  return low + ratio * (high - low);
}

function roundUpToStep(value: number, step: number): number {
  return Math.ceil(value / step) * step;
}

function computeTargetPrice(): number {
  const raw = retracementPrice(HIGH_USD, LOW_USD, FIB_382);
  return roundUpToStep(raw, 20);
}

const TARGET_USD = computeTargetPrice();

// --- Text builder ---
function formatUsd(value: number): string {
  return "$" + value.toLocaleString("en-US");
}

function buildPrediction(): string {
  const target = formatUsd(TARGET_USD);
  const high = formatUsd(HIGH_USD);
  const low = formatUsd(LOW_USD);
  const spot = formatUsd(SPOT_USD);
  return (
    `Bitcoin ${target} at 21:00 WIB, 5 Dec 2026. ` +
    `After the ~12% crash from ${high} to ${low} on 3 Dec — $2.64B liquidations on the US quantum-encryption warning — spot holds ~${spot}; ` +
    `a 38.2% Fibonacci retracement of that drop targets ${target}. ` +
    `Wrong if ${low} breaks.`
  );
}

// --- Validation ---
function validate(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(`Prediction must be 1-280 chars, got ${text.length}`);
  }
  if (!text.includes("$54,120")) {
    throw new Error("Prediction must mention $54,120");
  }
  if (!text.includes("21:00 WIB")) {
    throw new Error("Prediction must mention the target time");
  }
}

const prediction = buildPrediction();
validate(prediction);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", prediction, "utf8");
console.log(prediction);
console.log(`chars: ${prediction.length}`);
