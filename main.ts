import { mkdirSync, writeFileSync } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
const formula =
  "FORMULA: '[PRODUCT + size/material] on [SURFACE], " +
  "[BACKGROUND color/texture], soft [LIGHT: window/daylight] " +
  "from 45 degrees [left/right], [ANGLE: eye-level/45 top-down], " +
  "[LENS: 85mm, f/8], [STYLE: clean e-commerce/minimal lifestyle], " +
  "sharp label, true colors, gentle shadow, no hands, no clutter, " +
  "square crop, copy space above.'";
const example =
  "EXAMPLE: 'Matte black 350ml steel bottle on wet slate, " +
  "warm beige backdrop, soft window light from 45 degrees left, " +
  "eye-level, 85mm f/8, minimal lifestyle, condensation droplets, " +
  "sharp logo, true colors, gentle shadow, no hands, square crop, " +
  "copy space above.'";
const line = [formula, example].join(" ");
writeFileSync(`${out}/entry.txt`, line);
console.log(line);
