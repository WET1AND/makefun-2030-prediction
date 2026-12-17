// Revision after first check run: 146/160 confirmed, kept as written.
// Entry: funniest realistic 2030 prediction, cap 160 chars, wholesome.
// Headline test: a reasonable person could imagine reading this in 2030.
// Robot barista memory is the believable tech: order, birthday, breakup
// is an escalating ladder of things a loyal machine would remember.
// The twist lands last: perfect memory, wrong name on the cup, which
// is the one coffee-shop ritual everyone already knows by heart.
// "In perfect calligraphy" spends the remaining budget on the image
// of a robot carefully lettering the wrong name beautifully.
// Numbers and specifics beat a generic robots-take-over line, and
// the joke stays gentle enough to share with family, per the brief.
// Eight candidates were pairwise-judged in candidates.md; this won
// on scene, twist timing, and first-read clarity over drone jokes.
// Title is the sentence itself, matching the short-hook board pattern.
// Length is guarded in code so an over-cap edit fails loudly.
// Output goes to /output/entry.txt with a trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "In 2030, my robot barista remembers my oat-milk order, my birthday, and the breakup — and still writes 'Brian' on the cup, in perfect calligraphy.";
const CAP = 160;

if ([...text].length > CAP) {
  throw new Error(`entry too long: ${[...text].length}/${CAP}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${[...text].length}/${CAP} ${text}`);
