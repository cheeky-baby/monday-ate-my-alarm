import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), "Monday hid my alarm inside the laundry basket, buried my keys under yesterday's mail, and left my patience in the coffee I spilled on my only clean shirt.");
