#!/usr/bin/env node
// The number a #measure screen calls "Page": a hash the page takes of its own script (FNV-1a, 32 bits, over the script's
// characters), so that a screenshot can be tied to a build. This prints the same number for a built file.
//   node tools/measure/version.mjs [index.html]
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
export function pageNumber(html) {
  const src = html.slice(html.indexOf('<script>') + 8, html.lastIndexOf('</script>')); let h = 0x811c9dc5;
  for (let i = 0; i < src.length; i++) h = Math.imul(h ^ src.charCodeAt(i), 0x01000193);
  return { page: (h >>> 0).toString(16).padStart(8, '0'), characters: src.length };
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const f = process.argv[2] || path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'index.html'), v = pageNumber(readFileSync(f, 'utf8'));
  console.log(`Page ${v.page} (${v.characters} characters of script)`);
}
