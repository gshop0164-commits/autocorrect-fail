// Funniest Autocorrect Fail — entry program.
// One line that reads as a hilarious autocorrect fail, written to
// /output/entry.txt (1 to 199 characters).
import { mkdirSync, writeFileSync } from "node:fs";

const fail =
  'Text to my boss: "Running late, stuck in traffic" — autocorrect ' +
  'sent "stuck in traffic with a giraffe" and now HR wants to meet the giraffe.';

if ([...fail].length > 199) throw new Error("fail over 199 characters");
if (fail.includes("\n")) throw new Error("fail must be a single line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", fail, "utf8");
console.log(fail);
console.log("chars:", [...fail].length);
