import { mkdirSync, writeFileSync } from "node:fs";

// The one percent excuse: the laptop's last line, spoken in first person,
// spending its final percent on the sentence itself instead of saving work.
const EXCUSE =
  "One percent left — I'm spending it on this sentence instead of saving your work. You're welcome.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
console.log(EXCUSE);
