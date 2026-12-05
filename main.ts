import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I've watched you burn the rice exactly once, in 2019, and you've blamed me for it at every single meal since.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
