// Funniest Autocorrect Fail — entry program.
// One line that reads as a hilarious autocorrect fail.
import { mkdirSync, writeFileSync } from "node:fs";

const fail = "Text to my boss: \"Running late, stuck in traffic\" — autocorrect " +
  "sent \"stuck in traffic with a giraffe\" and now HR wants to meet the giraffe.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", fail, "utf8");
console.log(fail);
console.log("chars:", [...fail].length);
