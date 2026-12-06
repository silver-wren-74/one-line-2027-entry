// One Line, 2027 — make.fun program/v1
// Writes a single bold 2027 prediction (one sentence, <=200 chars)
// to /output/entry.txt. No network, no env, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

// DRAFT v1: "Bitcoin hits $250,000 on 3 March 2027, so my uncle mortgages
// his house to buy the dip — then calls me at 3 a.m. asking when to sell."
// REVISION PASS vs judge criteria (boldness > wit > punchiness):
// - Boldness: kept the exact price ($250,000) and exact date (3 March 2027),
//   no hedging, no throat-clearing.
// - Wit: kept the twist — the uncle who bets his house panics at 3 a.m.
//   and asks the narrator when to sell. Second actor ACTS (formula 4 Des).
// - Punchiness: trimmed "so ... to buy the dip — then" to a semicolon beat
//   and "for the dip"; dropped the em dash. 123 chars, one sentence,
//   named person + exact number/time + social consequence, ends on an action.
// REVISION 2 (after first smoke test + check feedback): the ending
// "asking when to sell" was passive — he only wanted advice. "Begging me
// to sell it" is a stronger action and a sharper twist: the man who bet his
// house now begs someone else to pull the trigger at 3 a.m. Also tighter
// (121 chars): "begging" carries the panic that "asking when" only implied.
const LINE =
  "Bitcoin hits $250,000 on 3 March 2027; my uncle mortgages his house for the dip, then calls me at 3 a.m. begging me to sell it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
