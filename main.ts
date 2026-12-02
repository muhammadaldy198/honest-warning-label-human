import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
// nine bags, numb hands, one trip
const line = "WARNING: Contents will carry nine grocery bags in one trip, lose feeling in both hands, and call it efficiency.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
chmodSync("/output/entry.txt", 0o644);
