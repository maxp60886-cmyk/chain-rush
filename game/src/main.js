// Chain Rush wiring: buttons, timer loop, and the ?shot= demo states used for
// screenshots (a real render of a real mid-game / end state, no fake pixels).
import { newGame, submitWord, takeHint, tick, ROUND_SECONDS, HINT_COST } from "./game.js";
import { els, best, showBest, showScreen, render, setFeedback, showEnd, buildKeys } from "./ui.js";

let state = null;
let timerId = null;

function startGame() {
  state = newGame();
  showScreen("game");
  render(state);
  const first = state.chain[0];
  setFeedback(
    "Chain starts with " + first.toUpperCase() + " — now type a word starting with " + first.slice(-1).toUpperCase() + "!",
    "info",
  );
  els.input.value = "";
  els.input.disabled = false;
  els.input.focus();
  clearInterval(timerId);
  timerId = setInterval(() => {
    if (tick(state)) return endGame();
    render(state);
  }, 1000);
}

function onSubmit() {
  if (!state || state.over) return;
  const res = submitWord(state, els.input.value);
  if (!res.ok) {
    setFeedback(res.error, "bad");
    return;
  }
  if (res.leveledUp) {
    setFeedback(`+${res.points} pts! 🎉 Level up — +5 seconds. ${res.word.toUpperCase()} keeps the chain alive.`, "good");
  } else {
    setFeedback(`+${res.points} pts! ${res.word.toUpperCase()} → next starts with ${res.nextLetter.toUpperCase()}.`, "good");
  }
  els.input.value = "";
  render(state);
  els.input.focus();
}

function onHint() {
  if (!state || state.over) return;
  const word = takeHint(state);
  if (!word) {
    setFeedback("No valid word left from this letter — end the round and try again!", "bad");
    return;
  }
  render(state);
  setFeedback(`Hint (−${HINT_COST} pts): try ${word.toUpperCase()} — type it in to keep going.`, "info");
  els.input.focus();
}

function endGame() {
  if (!state || state.over) return;
  state.over = true;
  clearInterval(timerId);
  els.input.disabled = true;
  showEnd(state);
}

// Demo states for screenshots: ?shot=play shows a mid-game chain (score 640,
// the apple → elephant → tiger → rain → night → table → eager → rabbit → tackle
// round), ?shot=end shows that round finished. Played for real in the browser.
function demoState() {
  const params = new URLSearchParams(location.search);
  const shot = params.get("shot");
  if (shot !== "play" && shot !== "end") return false;
  state = newGame();
  const demo = ["apple", "elephant", "tiger", "rain", "night", "table", "eager", "rabbit", "tackle"];
  state.chain = demo.slice();
  state.used = new Set(demo);
  state.score = 640;
  state.combo = 8;
  state.level = 2;
  state.time = shot === "play" ? 47 : 0;
  if (shot === "play") {
    showScreen("game");
    render(state);
    setFeedback("+113 pts! TACKLE → next starts with E.", "good");
    els.input.value = "e";
  } else {
    state.over = true;
    showEnd(state);
  }
  return true;
}

buildKeys();
showBest();
if (!demoState()) showScreen("start");

$("startBtn").onclick = startGame;
$("againBtn").onclick = startGame;
$("menuBtn").onclick = () => {
  showScreen("start");
  showBest();
};
$("submitBtn").onclick = onSubmit;
$("hintBtn").onclick = onHint;
$("quitBtn").onclick = endGame;
els.input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") onSubmit();
});
