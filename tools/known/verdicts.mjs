// What a lane's check (docs/research/verification/<lane>.md) says of a claim (work order 012). Used by tools/known/build.mjs to mark the claims
// that were not checked. It reads the cell under "Supports" or "Verdict" in the row or rows of a table whose first cell names the claim's
// number (alone, in a list or in a range), or the check's own lists "Could not check" and "Not attempted". Bold and other marks do not
// matter. A verdict it does not know stops the build: a new word is to be read by someone and added here, never taken for "checked".
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'docs', 'research', 'verification'), files = {};
const YES = /^(confirmed|partly|checked|arithmetic checked|wrong|grade too high|regraded|not supported)\b/, NO = /^(could not (be )?(check|open|verif)|not (attempted|checked|verified|opened)|unable to)/;
// (a word that opens like a yes and is then questioned or taken back: "Checked? No", "Confirmed: pending")
const DOUBT = /^[a-z ]*?(confirmed|partly|checked|high|regraded|supported|wrong)\s*(\?|[:,]?\s*(no|not yet|pending|unverified|unchecked|to be)\b)/;
const plain = (s) => s.replace(/[*_`]/g, '').trim().toLowerCase();
// the numbers a cell names: "35", "32a", "C50", "19–22", "1, 3, 4", "#203, #204"
export const numbers = (s) => s.replace(/\([^)]*\)/g, '').replace(/[*`#\s.]/g, '').split(',').flatMap((v) => { const m = /^([A-Z]?)(\d+)[–-]\1(\d+)$/.exec(v); return m ? Array.from({ length: m[3] - m[2] + 1 }, (_, i) => m[1] + (+m[2] + i)) : [v]; });

// true: it was checked (whatever came of it); false: it was not. `text` may be given in place of the file.
export function wasChecked(claim, text) {
  const [lane, n] = claim.split('#'), lines = (text ?? (files[lane] ||= readFileSync(path.join(dir, lane + '.md'), 'utf8'))).split('\n'), says = []; let at = -1, head = false;
  for (const l of lines) {
    if (!l.startsWith('|')) {
      head = false; const m = /^(could not check|not attempted|not checked)[^:]*:(.*)$/.exec(plain(l)); if (m && numbers(m[2].toUpperCase()).includes(n.toUpperCase())) says.push(m[1]);
      continue;
    }
    const c = l.split('|').slice(1, -1); if (!head) { head = true; at = c.findIndex((x) => /^(supports|verdict)/.test(plain(x))); continue; }
    if (at < 0 || !numbers(c[0]).includes(n)) continue; says.push(plain(c[at] || ''));
  }
  if (!says.length) throw new Error(`${claim}: its check has no row and no list that names it`);
  for (const s of says) if (DOUBT.test(s) || (!YES.test(s) && !NO.test(s))) throw new Error(`${claim}: its check says "${s.slice(0, 60)}", which tools/known/verdicts.mjs does not know`);
  return !says.some((s) => NO.test(s));
}
