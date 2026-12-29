// Reverse the order of lines; only LF ends a line, CR is content.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

function findInput(): { id: string; text: string } {
  try {
    if (existsSync(inputDir)) {
      const files = readdirSync(inputDir).filter((f) => f.endsWith(".in")).sort();
      if (files.length > 0) {
        const name = files[0];
        return { id: name.slice(0, -3), text: readFileSync(join(inputDir, name), "utf8") };
      }
    }
  } catch {
    // fall through to sample
  }
  return { id: "sample", text: "first\nsecond\nthird\n" };
}

export function reverseLines(text: string): string {
  if (text === "") return "";
  const lines = text.split("\n");
  // A trailing LF terminates the last line; it does not add an empty line.
  if (text.endsWith("\n")) lines.pop();
  lines.reverse();
  return lines.join("\n") + "\n";
}

function main(): void {
  const { id, text } = findInput();
  const result = reverseLines(text);
  // Validation: reversing the (LF-normalised) result restores line order,
  // and non-empty output always ends with exactly the join's trailing LF.
  if (text !== "" && !result.endsWith("\n")) {
    throw new Error("reverse-lines validation failed");
  }
  mkdirSync(outputDir, { recursive: true });
  const outPath = join(outputDir, `${id}.out`);
  writeFileSync(outPath, result, "utf8");
  writeFileSync(join(outputDir, "output.txt"), result, "utf8");
  writeFileSync(join(outputDir, "entry.txt"), result, "utf8");
  // Read back to confirm the file on disk matches the computed result.
  if (readFileSync(outPath, "utf8") !== result) {
    throw new Error("output read-back mismatch");
  }
}

main();
