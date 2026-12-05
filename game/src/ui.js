// Chain Rush UI: screens, stats, chain chips, on-screen keyboard, feedback.
import { longestWord } from "./game.js";

const $ = (id) => document.getElementById(id);

export const els = {
  start: $("startScreen"),
  game: $("gameScreen"),
  end: $("endScreen"),
  score: $("score"),
  time: $("time"),
  combo: $("combo"),
  level: $("level"),
  count: $("count"),
  req: $("reqLetter"),
  reqHint: $("reqHint"),
  chain: $("chain"),
  input: $("wordInput"),
  feedback: $("feedback"),
  timerStat: $("timerStat"),
};

export function best() {
  return +(localStorage.getItem("chainRushBest") || 0);
}

export function showBest() {
  $("bestLine").textContent = "Best score: " + best();
}

export function showScreen(which) {
  els.start.classList.toggle("hidden", which !== "start");
  els.game.classList.toggle("hidden", which !== "game");
  els.end.classList.toggle("hidden", which !== "end");
}

export function render(state) {
  els.score.textContent = state.score;
  els.time.textContent = Math.max(0, state.time);
  els.combo.textContent = "×" + (1 + state.combo * 0.1).toFixed(1);
  els.level.textContent = state.level;
  els.count.textContent = state.chain.length - 1;
  const last = state.chain[state.chain.length - 1];
  const letter = last.slice(-1);
  els.req.textContent = letter.toUpperCase();
  els.reqHint.textContent = "Last word: " + last.toUpperCase() + "  ·  next word starts with " + letter.toUpperCase();
  els.chain.innerHTML = state.chain
    .map((w) => '<span class="chip">' + w.toUpperCase() + "</span>")
    .join('<span style="align-self:center;color:#94a3b8">→</span>');
  els.timerStat.classList.toggle("timer-low", state.time <= 10);
}

export function setFeedback(msg, kind) {
  els.feedback.textContent = msg;
  els.feedback.className = "feedback " + (kind || "");
}

export function showEnd(state) {
  const final = state.score;
  const prevBest = best();
  if (final > prevBest) localStorage.setItem("chainRushBest", String(final));
  $("finalScore").textContent = final;
  $("finalStats").textContent =
    "Words chained: " + (state.chain.length - 1) +
    "  ·  Level reached: " + state.level +
    "  ·  Longest word: " + longestWord(state) + " letters";
  $("bestMsg").textContent = final > prevBest ? "🏆 New best score!" : "Best score: " + Math.max(prevBest, final);
  $("finalChain").innerHTML = state.chain
    .map((w) => '<span class="chip">' + w.toUpperCase() + "</span>")
    .join('<span style="align-self:center;color:#94a3b8">→</span>');
  showScreen("end");
  showBest();
}

// A–Z on-screen keyboard plus backspace / clear, typing straight into the input.
export function buildKeys() {
  const box = $("keys");
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach((ch) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = ch;
    b.onclick = () => {
      els.input.value += ch.toLowerCase();
      els.input.focus();
    };
    box.appendChild(b);
  });
  const back = document.createElement("button");
  back.type = "button";
  back.textContent = "⌫";
  back.className = "wide";
  back.onclick = () => {
    els.input.value = els.input.value.slice(0, -1);
    els.input.focus();
  };
  const clear = document.createElement("button");
  clear.type = "button";
  clear.textContent = "Clear";
  clear.className = "wide";
  clear.onclick = () => {
    els.input.value = "";
    els.input.focus();
  };
  box.appendChild(back);
  box.appendChild(clear);
}
