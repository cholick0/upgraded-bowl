// One Pack, One Seriously Upgraded Bowl
// Writes the recipe text the judge reads to entry.txt in the output dir.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `Miso-Lime Coconut Noodles

1 pack instant noodles + seasoning sachet.
Broth boost: 1 tbsp white miso, 120 ml coconut milk, 1 tsp fish sauce, 1/2 tsp sugar, juice of 1/2 lime.
Protein: 100 g tinned tuna, drained. Veg: 80 g frozen peas, 2 spring onions sliced.
Egg: 1. Toppings: 1 tsp chilli crisp, 1 tsp sesame seeds, lime wedge.

1. Boil 500 ml water. Egg in, simmer medium 6.5 min; then cold water.
2. Reboil: noodles + seasoning, 2 min high, stir once.
3. Heat low. Coconut milk, miso, fish sauce, sugar in; warm 1 min, no boiling.
4. Peas + tuna in, 1 min till bright green.
5. Off heat, lime in. Bowl it up: halved egg, spring onions, chilli crisp, sesame on top.

Variations: (1) Veggie: 100 g tofu for tuna, 2 tsp soy for fish sauce. (2) Peanut: 1 tbsp peanut butter in step 3, no coconut milk.
Tips: 1) Noodles 30 s short of pack time; they finish in broth, springy not soggy. 2) Warm the bowl first; broth silky, not greasy. 3) Lime last off heat: acid bright, richness balanced, no split.`;

// The gate only accepts 1..1000 characters; fail loudly here rather than
// ship an entry the scorer would refuse.
const chars = [...recipe].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry text is ${chars} chars, outside the 1..1000 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
console.log(`wrote entry.txt (${chars} chars)`);
