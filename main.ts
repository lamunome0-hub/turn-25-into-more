// Turn $25 Into More in 7 Days — make.fun one-liner entry.
// The judge compares the text itself, so this program has one job:
// write that exact text to /output/entry.txt, byte-for-byte, every run.
// Craft: the $25 is touched on day one, the route is concrete, the
// numbers add up over the week, and the first step starts right away.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Day 1: spend $25 on flour, sugar and a borrowed oven; bake 50 cookies, sell at $2 each at the office by Day 3; reinvest every dollar into the next batch — $25 becomes $200 by Day 7, or I eat the evidence.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
