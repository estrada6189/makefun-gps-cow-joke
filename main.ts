import { mkdirSync, writeFileSync } from "node:fs";

const joke = "In 200 metres, turn left at the cow — yes, the cow, she's the only landmark I trust out here.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
