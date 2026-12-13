// An original inspired-by perfume recipe from the public note pyramid:
// citrus sparkle, rose-jasmine heart, patchouli-vanilla-musk base.
// Beginner quantities for a 10 ml roller, with a patch-test safety note.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = [
  "Citrus-Rose Roller (inspired-by, not a copy) — 10 ml",
  "Base: 9 ml fractionated coconut oil in a clean roller bottle.",
  "Top: 6 drops bergamot + 4 drops sweet orange (Sicilian-orange brightness).",
  "Heart: 5 drops rose, 4 drops jasmine, 2 drops lychee fragrance oil.",
  "Base notes: 3 drops patchouli, 2 drops vetiver, 3 drops vanilla, 2 drops white musk.",
  "Roll gently to mix, rest 10 days in a dark drawer so the citrus softens into the rose, then shake before first use.",
  "Patch-test on the inner elbow for 24 hours; keep off broken skin and out of sun after citrus.",
].join("\n");

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, recipe + "\n", "utf8");
console.log(recipe);
