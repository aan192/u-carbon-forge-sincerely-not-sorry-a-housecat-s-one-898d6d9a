import fs from "node:fs";

const line = "The coffee is on the keyboard because you put it where I walk, and if the spacebar sticks now, that is between you and the spacebar.";

if (line.length > 200) {
  throw new Error(`Line too long: ${line.length}`);
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line, "utf8");
process.stdout.write(line);
