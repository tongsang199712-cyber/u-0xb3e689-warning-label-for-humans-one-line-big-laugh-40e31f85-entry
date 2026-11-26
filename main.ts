const fs = require("node:fs");
const path = require("node:path");

const LINE = "WARNING: Contents include strong opinions, selective hearing, and confidence far exceeding the manufacturer's specifications.";

function main() {
  if (typeof LINE !== "string" || LINE.length < 1 || LINE.length > 160) {
    throw new Error("Line must be 1 to 160 characters, got " + LINE.length);
  }
  if (LINE.trim().length === 0) {
    throw new Error("Line must not be only whitespace");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("Line must be a single line");
  }
  const outDir = "/output";
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, "entry.txt");
  fs.writeFileSync(outPath, LINE, "utf8");
  fs.chmodSync(outPath, 0o644);
}

main();
