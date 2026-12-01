// Solana One-Liner Open — @berkahmuse-2 entry.
// Writes one line of copy pitching Solana to /output/entry.txt.
// Deterministic: no clock, no network, no randomness, no secrets.
// Run: node main.ts  (Node 22+)
import { mkdirSync, writeFileSync } from "node:fs";

// The line is built in two beats: the setup (payment lands before you can
// pocket your phone) and the close (the scale + sub-penny cost that makes
// the speed believable). Splitting them keeps the pitch's turn visible.
const SETUP = "On Solana, your payment lands before you can pocket your phone";
const CLOSE = " — thousands a second, for less than a penny.";
const LINE = SETUP + CLOSE;

// The competition gate is one non-blank line of 1-200 characters (UTF-8).
// Refuse to write anything that would fail it instead of silently
// submitting a broken entry.
const MAX_LINE_CHARS = 200;
if (
  LINE.length < 1 ||
  LINE.length > MAX_LINE_CHARS ||
  LINE.trim().length === 0 ||
  LINE.includes("\n")
) {
  throw new Error(
    `entry line must be one non-blank line of 1-${MAX_LINE_CHARS} characters, got ${LINE.length}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
