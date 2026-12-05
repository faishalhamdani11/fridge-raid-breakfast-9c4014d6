import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = "THE 10-MINUTE FRIDGE-RAID POWER SCRAMBLE\n\nYou need (serves 1 hungry student): 3 eggs, 1 handful frozen veg (peas/corn), 2 slices of bread, 3 tbsp Greek yogurt, 1 tsp butter or oil, salt, pepper, hot sauce.\n\n1. Toast the bread. Meanwhile heat the butter in your one pan on medium.\n2. Frozen veg straight in \u2014 no thawing, no extra dishes. Stir 2 minutes until hot.\n3. Beat the eggs in the mug you will drink from later. Pour over the veg.\n4. Scramble gently 2-3 minutes until just set but still soft. Kill the heat early \u2014 eggs keep cooking.\n5. Fold in the yogurt off the heat: creamy, tangy, extra protein, zero extra pans. This is the trick.\n6. Pile it on the toast. Salt, pepper, hot sauce. Eat over the sink like a champion.\n\nProtein ~28g (eggs 18g + yogurt 6g + bread/veg 4g). Cost: pocket change. Dishes: one pan, one mug, one plate. Time: 10 minutes, shower not included.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
