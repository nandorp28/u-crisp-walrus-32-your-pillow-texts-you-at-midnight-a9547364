// Your Pillow Texts You at Midnight
// One line, at most 140 characters, ending with a period: the pillow
// reports what the owner did, then takes its small revenge.

import { mkdirSync, writeFileSync } from "node:fs";

type Beat = {
  text: string;
  // How much of the joke this beat carries: setup, escalation, sting.
  weight: number;
};

const beats: Beat[] = [
  { text: "12:03.", weight: 1 },
  {
    text: "You hid your phone under me to stop scrolling, then lifted me 14 times to peek.",
    weight: 3,
  },
  { text: "I set it to Do Not Disturb; I am the disturbance.", weight: 4 },
];

function assemble(parts: Beat[]): string {
  return parts.map((part) => part.text.trim()).join(" ");
}

function validate(line: string): void {
  const length = [...line].length;
  if (length < 1 || length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${length}`);
  }
  if (!line.endsWith(".")) {
    throw new Error("the midnight text must end with a period");
  }
  if (line.includes("\n")) {
    throw new Error("the entry is one line only");
  }
  // Only a pillow could send this: the phone was hidden under it.
  if (!line.includes("under me")) {
    throw new Error("the line must stay in the pillow's voice");
  }
  // The sting has to be the last beat, and it has to outweigh the setup.
  const sting = beats[beats.length - 1];
  if (sting.weight <= beats[0].weight) {
    throw new Error("the final beat must carry the punchline");
  }
}

const line = assemble(beats);
validate(line);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`${[...line].length} chars: ${line}`);
