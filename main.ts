import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `You are my first customer, so I will not pretend this is a launch.

I run a one-desk shop that reads the small print people sign at midnight and tells them, in plain words, which three lines will cost them money. Last Tuesday at 11:47 p.m. a baker on a street with one working lamp nearly agreed to a $340 monthly fee hiding under the word "support." It took me nine minutes to find it. She laughed, then went quiet, then asked why nobody had read it before.

That quiet is the whole business. Send me one contract, lease, or terms page before you sign. By 8 a.m. you get one page back: what you owe, when it renews, how you leave, and the sentence I would circle in red. No dashboard, no subscription, no cheerful robot summary of the parts that were already harmless.

It costs $19 for the first document. If I find nothing that matters, you pay nothing and I will say so plainly.

Reply with the document you have been avoiding. I read boring lines for a living, so they cannot ambush you later.`;

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text + "\n");
