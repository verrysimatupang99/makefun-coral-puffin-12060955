import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputFile = join(outputDirectory, "entry.txt");

const prediction = "In 2027, doctors in 40 countries prescribe AI memory lockets; when my mother forgets my name, her locket whispers it back.";

if (!prediction.trim() || [...prediction].length > 200) {
  throw new Error("prediction violates the 1-200 character gate");
}

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(outputFile, prediction, "utf8");
