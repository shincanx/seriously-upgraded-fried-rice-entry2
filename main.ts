// Black Garlic & Crispy Chicken-Skin Fried Rice — entry 2 for
// make.fun "The Seriously Upgraded Fried Rice Recipe".
// Writes the complete recipe to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt) and prints it to stdout.
// Gate: entry.txt must be 1-1000 characters of UTF-8 text.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `BLACK GARLIC & CRISPY CHICKEN-SKIN FRIED RICE
Serves 2. 3 cups day-old rice.
SAUCE: 2 tbsp black garlic paste, 1 tbsp soy, 1 tsp oyster sauce, 1 tsp sesame oil. PROTEIN: 150g chicken thigh, skin on. VEG: 100g peas, 3 spring onions. EGG: 2. AROMATICS: 3 garlic cloves, 1 tsp ginger, 1 tbsp chilli oil.
0:00 High heat, dry wok. Chicken skin-down 6 min until skin shatters crisp. Rest, slice; keep skin aside.
0:08 Medium-high, 1 tbsp oil. Garlic + ginger 30 sec, egg in, scramble 1 min, remove.
0:09 High heat, rice in, press flat, 2 min untouched to char. Sauce round the edge, toss 2 min.
0:11 Peas + chicken in, 1 min. Egg back, spring onions, chilli oil, toss 30 sec. Top with crisp skin.
VARIATIONS: (1) Prawns: 150g prawns for chicken, fried shallots for skin. (2) Sweet heat: stir 1 tsp gochujang into the sauce.
TIPS: (1) Separate grains: day-old rice, never fresh. (2) Smoky: hottest wok, rice untouched till it chars. (3) Never soggy: sauce down the wok edge, not on the rice; serve at once.`;

const len = [...RECIPE].length;
if (len < 1 || len > 1000) {
  throw new Error(`recipe length ${len} chars is outside the 1-1000 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, RECIPE, "utf8");
console.log(RECIPE);
console.log(`\n[entry: ${len} chars -> ${outPath}]`);
