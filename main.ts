import { mkdirSync, writeFileSync } from "node:fs";

// The one percent excuse: the laptop's last line, spoken in first person,
// spending its final percent on the sentence itself instead of saving work.
const LINE =
  "One percent left, and I'm spending it on this sentence instead of saving your work.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
