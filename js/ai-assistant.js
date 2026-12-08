// After deploying the Cloudflare Worker (see README), paste its URL here.
const WORKER_URL = "";

const chat = document.getElementById("chat");
const form = document.getElementById("chat-form");
const input = document.getElementById("chat-input");
const levelEl = document.getElementById("level");
const modeEl = document.getElementById("mode");
let history = [];
try { history = JSON.parse(localStorage.getItem("openpath-chat")) || []; } catch (e) {}

modeEl.textContent = WORKER_URL ? "Live AI mode" : "Demo mode (not real AI)";
if (WORKER_URL) modeEl.classList.add("live");

function add(role, text) {
  const d = document.createElement("div");
  d.className = "bubble " + (role === "me" ? "me" : "ai");
  d.textContent = text; chat.appendChild(d); chat.scrollTop = chat.scrollHeight;
  return d;
}
function save(role, text) {
  history.push({ role, text }); history = history.slice(-30);
  try { localStorage.setItem("openpath-chat", JSON.stringify(history)); } catch (e) {}
}

const DEMO = [
  ["internet", "The internet is a giant network of connected computers that share information. (Demo answer)"],
  ["fraction", "A fraction is a part of a whole. In 1/4, the 4 equal parts make the whole and you take 1. (Demo answer)"],
  ["study", "Try 25 minute study sessions with 5 minute breaks, and sleep well. (Demo answer)"]
];
function demoReply(msg, level) {
  const m = msg.toLowerCase();
  const hit = DEMO.find(d => m.includes(d[0]));
  const base = hit ? hit[1] : "This is demo mode, so I only know a few topics: internet, fractions and study habits. Deploy the Worker to get real AI answers.";
  return level === "beginner" ? base + " (Beginner level: simple words.)" : base;
}
function suggestion() {
  const done = store.get().done;
  const next = LESSONS.find(l => !done.includes(l.id));
  return next ? Suggested next lesson: ${next.title} : "You finished every lesson. Try a quiz to test yourself!";
}

history.forEach(h => add(h.role, h.text));
if (!history.length) add("ai", "Hi! Ask me any school question. Choose your level above first.");

form.onsubmit = async e => {
  e.preventDefault();
  const msg = input.value.trim();
  if (!msg) return;
  input.value = ""; add("me", msg); save("me", msg);
  const wait = add("ai", "Thinking…");
  let reply;
  try {
    if (!WORKER_URL) throw new Error("demo");
    const r = await fetch(WORKER_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: msg, level: levelEl.value }) });
    if (!r.ok) throw new Error("bad response");
    reply = (await r.json()).reply;
    if (!reply) throw new Error("empty");
  } catch (err) {
    reply = (err.message === "demo" ? "" : "Live AI is unavailable right now, so here is a demo answer. ") + demoReply(msg, levelEl.value);
  }
  wait.textContent = reply + "\n\n" + suggestion();
  save("ai", wait.textContent);
};
document.getElementById("clear-chat").onclick = () => { history = []; try { localStorage.removeItem("openpath-chat"); } catch (e) {} chat.innerHTML = ""; add("ai", "Chat cleared. Ask me anything!"); };