// Office one-liner entry, recurring Synergy.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const line = 'Our meeting could have been an email, but the email would have needed a meeting to approve its tone, so now we have a recurring series called Synergy.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line + '\n');
