import { mkdirSync, writeFileSync } from "node:fs";

const joke = "In 200 metres, turn left at the cow — yes, the cow. She's the only landmark out here I still trust.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
