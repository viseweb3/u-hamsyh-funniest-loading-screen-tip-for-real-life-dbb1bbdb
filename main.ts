// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

// One loading-screen tip for surviving adult life, 17 words: the spinach
// in every fridge is a four-day health claim quietly turning into evidence.
const entry =
  "Tip: You bought spinach, so you're healthy now — for four days, after which it becomes evidence.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
