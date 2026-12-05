// One line to your past self before that trade.
// Writes the chosen line to /output/entry.txt — plain text, no network.
// The line is a direct stop command, not advice: close the laptop, eat,
// and look again in 2021 — the year the panic sale would have been absurd.
import { writeFileSync, mkdirSync } from "node:fs";

const LINE =
  "You are about to sell 2 BTC at $3,800 because the chart scared you. Close the laptop, eat something, and check again in 2021.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
