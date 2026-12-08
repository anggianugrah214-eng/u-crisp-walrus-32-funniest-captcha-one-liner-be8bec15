// Funniest CAPTCHA One-Liner — entry program.
// Writes exactly one line (<=200 chars) to /output/entry.txt:
// a CAPTCHA challenge speaking to a human proving they are not a robot.
// The joke must come from the machine's own voice: suspicion, a tiny bit
// of power, fake politeness. No network, no randomness, stdlib only.
//
// Candidate drafts (judged against the brief: machine speaking to a human,
// lands on first read, polite + suspicious + faintly smug, tight, fresh):
//   A. "Please select every square with a traffic light. Take your time — unlike you, I never get tired of being right."
//      Solid but traffic-light gags are the most common CAPTCHA joke there is.
//   B. "You clicked 'I'm not a robot' very fast. Suspiciously fast. Almost... programmatically fast."
//      Good sting, but "fast clicking = bot" is a familiar trope.
//   C. "I'm sorry, but your mouse moved a little too smoothly. Humans wobble. Please wobble."
//      Fresh angle: the machine polices human imperfection and demands the
//      human perform clumsiness to prove they are human. Fake politeness
//      ("I'm sorry, but..."), suspicion, smugness, and the twist lands on
//      the last two words. Picked.
//   D. "Select all the crosswalks. If you get this wrong, I'll assume you're a toaster with Wi-Fi and ambitions."
//      Funny image, but the toaster punchline aims at the robot, not the human.
//   E. "Before we continue: are you a robot? Please lie convincingly. I grade on confidence."
//      Cute, but it reads as a riddle about lying rather than a CAPTCHA speaking.
//
// Picked line: C.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I'm sorry, but your mouse moved a little too smoothly. Humans wobble. Please wobble.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
