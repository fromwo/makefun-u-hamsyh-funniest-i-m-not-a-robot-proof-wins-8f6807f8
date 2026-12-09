// A working u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8 entry (Node 22, standard library only):
// it writes one fixed sentence, a one-line proof of humanity about failing a CAPTCHA over a memory
// of a late grandmother pointing at traffic lights on walks, to /output/entry.txt.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The entry, kept in a single named constant so the exact bytes written are
// defined once and reused: one sentence, 21 words (limit 25), 117 chars
// (limit 1-250). Do not edit the wording; it is the submitted entry text.
const ENTRY =
  'I failed this CAPTCHA twice because I kept clicking the traffic lights my late grandmother used to point at on walks.';

writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ENTRY);
