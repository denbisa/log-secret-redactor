import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = readdirSync(inDir).find(f => f.endsWith('.in'));
// Every pattern character is ASCII and non-ASCII characters are never
// word characters here, so the three native regex passes in brief order
// (keys, then emails, then cards) leave all other text byte-identical.
// Guard scans with includes() measured slower than the passes themselves.
let s = readFileSync(inDir + '/' + name, 'utf8');
s = s.replace(/(?:sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]');
s = s.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL]');
s = s.replace(/\b\d{4}[- ]?\d{4}[- ]?\d{4}[- ]?\d{4}\b/g, '[CARD]');
writeFileSync(outDir + '/' + name.slice(0, -3) + '.out', s);
