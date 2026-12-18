// One Line: Your Wi-Fi Router Finally Confesses.
// Writes the single confession line to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const line =
  "I don't die at 11:47 every night because I'm broken — I die because that's when your neighbor's baby monitor wakes up, and frankly, between his screaming and your buffering, one of us had to leave the room.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(out + '/entry.txt', line + '\n');
console.log('The router has confessed:', line.length, 'characters, one line.');
