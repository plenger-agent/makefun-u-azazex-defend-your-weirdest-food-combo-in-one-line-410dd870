// Defend Your Weirdest Food Combo in One Line — entry for make.fun.
// Pisang goreng (fried banana) + sambal: a real Indonesian pairing.
// The line defends the combo in one sentence: hot, crisp, sweet banana
// against smoky chili heat — temperature, texture and contrast in one bite.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Fried banana, still crackling from the oil, dipped in sambal: its smoky heat makes the sweetness louder, and dessert steals the main course.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
