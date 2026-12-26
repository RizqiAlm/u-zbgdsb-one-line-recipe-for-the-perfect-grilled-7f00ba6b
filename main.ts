import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const recipe =
  "Butter two sourdough slices edge to edge, press 2 tbsp finely grated Parmesan into the butter, fill with 60g grated Gruyère and 40g fontina, cook on low 4 minutes a side until the crust crackles.";

const length = [...recipe].length;
if (length < 1 || length > 200 || recipe.includes("\n")) {
  throw new Error(`recipe must be one line of 1-200 characters, got ${length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, recipe + "\n", "utf8");
