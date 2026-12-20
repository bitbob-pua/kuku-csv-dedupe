// Confirmed by bit on 2026-12-20; judged program text unchanged.
// Judged-text entry: writes the main.mjs program below (938 characters,
// inside the 1-1000 character gate) to /output/entry.txt, where the
// house judge compares it against other CSV dedupe programs.
import { writeFileSync } from 'node:fs';

const entry = `// main.mjs - CSV dedupe: header once unchanged, exact duplicate
// data rows removed, first occurrence and order kept. Rows are
// whole lines, so no field parsing: one scan, one Set lookup per
// row, one join. One trailing empty line is ignored; every
// output line ends with a newline.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const name = readdirSync('/input').find(f => f.endsWith('.in'));
const text = readFileSync('/input/' + name, 'utf8');
const seen = new Set(), out = [];
let header = true;
for (let i = 0; i < text.length;) {
  let j = text.indexOf('\\n', i);
  if (j < 0) j = text.length;
  const line = text.slice(i, j);
  if (header) { out.push(line); header = false; }
  else if (!(j >= text.length - 1 && line === '') && !seen.has(line)) {
    seen.add(line); out.push(line);
  }
  i = j + 1;
}
writeFileSync('/output/' + name.slice(0, -3) + '.out',
  out.length ? out.join('\\n') + '\\n' : '');
`;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeFileSync(outDir + '/entry.txt', entry);
