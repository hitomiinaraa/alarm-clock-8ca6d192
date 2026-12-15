// The clock gets a private life overnight, then weaponises what it found.
// A vague promise becomes a fake book chapter, so the insult has a title.
// The absurdly exact sequel count lands last and turns delay into a habit.
// No button gets mentioned; the shame arrives through snooping instead.
import { mkdirSync, writeFileSync } from "node:fs";
const line = "Hey, it's 5. I read your diary while you slept, and chapter 'I'll start tomorrow' now has 214 identical sequels.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { encoding: "utf8", mode: 0o644 });
// One fixed string keeps every run byte-for-byte the same.
// A quiet harbour at first light asks for nothing but patience.
