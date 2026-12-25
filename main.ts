import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const BACKUP_REINDEER_LINE =
  "Loaner — Santa's beige courtesy reindeer, hitched up with a quarter-tank of oats whenever Rudolph's nose is in the shop.";

function emitBackupReindeerLine(): void {
  const line = BACKUP_REINDEER_LINE.trim();
  const charCount = [...line].length;
  const byteCount = Buffer.byteLength(line, 'utf8');
  if (charCount < 1 || charCount > 160 || byteCount === 0 || /[\r\n]/.test(line)) {
    throw new Error(`Invalid one-line entry (${charCount} chars, ${byteCount} bytes)`);
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, 'entry.txt'), line, 'utf8');
}

emitBackupReindeerLine();
