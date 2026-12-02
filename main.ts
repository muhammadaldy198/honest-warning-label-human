import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
// Nine bags, two hands, zero second trips: the label writes itself.

const labelText =
  "WARNING: Contents will carry nine grocery bags in one trip, lose feeling in both hands, and call it efficiency.";

const outputDir = "/output";
const outputPath = `${outputDir}/entry.txt`;

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, labelText);
chmodSync(outputPath, 0o644);
