import { mkdirSync, writeFileSync } from "node:fs";

// The funniest one-line hotel review a cat would leave for its human.
// 123 characters, one line, no trailing newline. Deterministic, stdlib only.
const LINE =
  "One star: the bed is a warm laptop that keeps closing whenever the staff needs to 'work.' I did not book a coworking space.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
