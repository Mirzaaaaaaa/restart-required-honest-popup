import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const POPUP_LINE =
  "Restart required: closing your unsaved 600-row spreadsheet now so we can add a weather widget to your taskbar.";

if (POPUP_LINE.trim().length === 0 || POPUP_LINE.length > 199) {
  throw new Error(`Popup line length out of range: ${POPUP_LINE.length}`);
}

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, POPUP_LINE, "utf8");
process.stdout.write(`${POPUP_LINE}\n`);
