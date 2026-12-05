// Chain Rush core: state, scoring, timer, hints. No DOM here except through the
// ui callbacks handed in — the rules live in one place so they are easy to test.
import { WORD_SET, RARE, wordsStartingWith, randomWord } from "./words.js";

export const ROUND_SECONDS = 90;
export const LEVEL_EVERY = 5; // every 5th chained word: +5s and a level up
export const LEVEL_BONUS_SECONDS = 5;
export const HINT_COST = 15;
export const MIN_WORD = 3;

export function newGame() {
  const first = randomWord();
  return {
    score: 0,
    time: ROUND_SECONDS,
    combo: 0,
    level: 1,
    used: new Set([first]),
    chain: [first],
    over: false,
  };
}

// Score for a word: 10 per letter + rare-letter bonuses, times the combo multiplier.
// Combo counts the current unbroken streak, so the multiplier grows as you keep going.
export function scoreWord(word, combo) {
  let bonus = 0;
  for (const ch of word) if (RARE[ch]) bonus += RARE[ch];
  const mult = 1 + combo * 0.1;
  return Math.round((word.length * 10 + bonus) * mult);
}

// Validate + apply a submitted word. Returns { ok, points?, error? }.
export function submitWord(state, raw) {
  const word = raw.trim().toLowerCase();
  const last = state.chain[state.chain.length - 1];
  const need = last.slice(-1);
  if (word.length < MIN_WORD) return { ok: false, error: "Too short — words need at least 3 letters." };
  if (word[0] !== need)
    return { ok: false, error: `Must start with ${need.toUpperCase()} (last letter of ${last.toUpperCase()}).` };
  if (state.used.has(word))
    return { ok: false, error: `Already used — find a fresh word starting with ${need.toUpperCase()}.` };
  if (!WORD_SET.has(word))
    return { ok: false, error: "Not in the word list — try a more common word." };

  state.combo += 1;
  const points = scoreWord(word, state.combo);
  state.score += points;
  state.chain.push(word);
  state.used.add(word);
  const played = state.chain.length - 1;
  let leveledUp = false;
  if (played % LEVEL_EVERY === 0) {
    state.level += 1;
    state.time += LEVEL_BONUS_SECONDS;
    leveledUp = true;
  }
  return { ok: true, points, word, leveledUp, nextLetter: word.slice(-1) };
}

// Spend 15 points for a valid next word, or null when the chain is stuck.
export function takeHint(state) {
  const last = state.chain[state.chain.length - 1];
  const opts = wordsStartingWith(last.slice(-1), state.used);
  if (!opts.length) return null;
  const word = opts[Math.floor(Math.random() * opts.length)];
  state.score = Math.max(0, state.score - HINT_COST);
  return word;
}

export function tick(state) {
  state.time -= 1;
  return state.time <= 0;
}

export function longestWord(state) {
  return Math.max(...state.chain.map((w) => w.length));
}
