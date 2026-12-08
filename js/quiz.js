const pick = document.getElementById("quiz-list");
const area = document.getElementById("quiz-area");
let qs = [], i = 0, score = 0, quizId = null;

LESSONS.forEach(l => {
  const b = document.createElement("button");
  b.textContent = ${l.icon} ${l.title};
  b.onclick = () => start(l.id);
  pick.appendChild(b);
});

function start(id) {
  quizId = id; qs = QUIZZES[id]; i = 0; score = 0;
  [...pick.children].forEach((b, n) => b.classList.toggle("on", LESSONS[n].id === id));
  ask();
}

function ask() {
  const q = qs[i];
  area.innerHTML = "";
  area.setAttribute("data-readable", "");
  const meta = document.createElement("p"); meta.textContent = Question ${i + 1} of ${qs.length}; meta.style.color = "var(--muted)";
  const h = document.createElement("h2"); h.textContent = q.q; h.style.color = "var(--deep)";
  area.append(meta, h);
  const fb = document.createElement("div"); fb.setAttribute("role", "status");
  const next = document.createElement("button"); next.className = "btn"; next.style.display = "none";
  next.textContent = i === qs.length - 1 ? "See my score" : "Next question";
  next.onclick = () => { i++; i < qs.length ? ask() : finish(); };
  q.o.forEach((text, n) => {
    const b = document.createElement("button"); b.className = "opt"; b.textContent = text;
    b.onclick = () => {
      const all = area.querySelectorAll(".opt"); all.forEach(x => x.disabled = true);
      all[q.a].classList.add("right");
      if (n === q.a) { score++; fb.className = "feedback"; fb.textContent = "Correct! " + q.why; }
      else { b.classList.add("wrong"); fb.className = "feedback"; fb.textContent = "Not quite. " + q.why; }
      next.style.display = "inline-flex"; next.focus();
    };
    area.appendChild(b);
  });
  area.append(fb, next);
}

function finish() {
  const d = store.get();
  const best = d.scores[quizId] ? Math.max(d.scores[quizId].score, score) : score;
  d.scores[quizId] = { score: best, total: qs.length };
  store.set(d);
  area.innerHTML = "";
  const h = document.createElement("h2"); h.style.color = "var(--deep)"; h.textContent = You scored ${score} out of ${qs.length};
  const p = document.createElement("p");
  p.textContent = score === qs.length ? "Perfect! Amazing work." : score >= 2 ? "Great job! Review the lesson to get them all." : "Good try! Read the lesson again and retry.";
  const row = document.createElement("div"); row.className = "row";
  const again = document.createElement("button"); again.className = "btn"; again.textContent = "Try again"; again.onclick = () => start(quizId);
  const link = document.createElement("a"); link.className = "btn ghost"; link.href = "progress.html"; link.textContent = "View progress";
  row.append(again, link); area.append(h, p, row);
}

const hash = location.hash.slice(1);
if (QUIZZES[hash]) start(hash);