import fs from 'node:fs';

const text: string = 'Sorry I missed standup — my Roomba, Greg, wedged himself against the bathroom door at 8:58, and I refused to lose a standoff to a robot I bought on sale.';

const charCount: number = Array.from(text).length;

if (charCount < 1 || charCount > 180) {
  throw new Error(`Entry must be 1-180 characters, got ${charCount}`);
}

if (charCount + 1 > 180) {
  throw new Error('Entry plus trailing newline must be at most 180 characters');
}

if (text.trim().length === 0) {
  throw new Error('Entry must not be only whitespace');
}

if (text.includes('\n') || text.includes('\r')) {
  throw new Error('Entry must be a single line');
}

if (text !== text.trim()) {
  throw new Error('Entry must not have leading or trailing whitespace');
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const outputPath: string = (process.env.MAKEFUN_OUTPUT_DIR ?? '/output') + '/entry.txt';

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(outputPath, text + '\n', 'utf8');

console.log(text);
process.exit(0);
