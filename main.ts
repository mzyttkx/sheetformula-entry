// One Spreadsheet Formula That Saves an Hour — make.fun entry.
// Writes the entry text (<=1000 chars) to /output/entry.txt.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = `The one-cell list cleaner (Sheets / Excel 365)

Paste in B2, point it at the messy column:
=SORT(UNIQUE(TOCOL(MAP(A2:A,LAMBDA(x,TRIM(x))),1)))

It trims stray spaces, drops blanks, removes duplicates and sorts A-Z, spilling the clean list down column B. No helper columns, no Remove Duplicates dialog, and it updates itself when A changes.

Example — A2:A8 in, B2 spills:
  " ana@x.com " -> ana@x.com
  bob@x.com     -> bob@x.com
  (blank)       -> cy@x.com
  ana@x.com
  " cy@x.com"
  bob@x.com

When to use: any pasted sign-up, invite or SKU list to de-dupe before you mail, count or join it.

Error checklist:
- #SPILL!: something sits below B2; clear column B.
- Case: Ana@ and ana@ merge in Sheets, not Excel; use LAMBDA(x,LOWER(TRIM(x))) to force it.
- Numbers stored as text sort before real numbers; convert the source first.
- Excel: bound the range (A2:A5000); Sheets takes A2:A.
- It cleans column A only; other columns won't line up afterwards.`;

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
if (ENTRY.length > 1000) throw new Error(`entry is ${ENTRY.length} chars, over the 1000 cap`);
writeFileSync(join(out, 'entry.txt'), ENTRY + '\n');
console.log(`wrote entry.txt (${ENTRY.length} chars)`);
