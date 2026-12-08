function render() {
  const d = store.get();
  const total = LESSONS.length;
  const pct = Math.round((d.done.length / total) * 100);
  const ids = Object.keys(d.scores);
  const avg = ids.length ? Math.round(ids.reduce((s, k) => s + d.scores[k].score / d.scores[k].total, 0) / ids.length * 100) : 0;
  document.getElementById("pct").textContent = pct + "%";
  document.getElementById("fill").style.width = pct + "%";
  document.getElementById("bar").setAttribute("aria-valuenow", pct);
  document.getElementById("lessons-done").textContent = ${d.done.length} / ${total};
  document.getElementById("avg").textContent = ids.length ? avg + "%" : "–";

  const sc = document.getElementById("scores"); sc.innerHTML = "";
  if (!ids.length) sc.textContent = "No quizzes taken yet. Try one in Activities.";
  ids.forEach(k => {
    const l = LESSONS.find(x => x.id === k); const p = document.createElement("p");
    p.textContent = ${l.title}: best score ${d.scores[k].score} / ${d.scores[k].total}; sc.appendChild(p);
  });

  const badges = [
    { i: "🌱", n: "First step", t: "Complete 1 lesson", ok: d.done.length >= 1 },
    { i: "🏆", n: "Lesson master", t: "Complete all lessons", ok: d.done.length === total },
    { i: "📝", n: "Quiz starter", t: "Finish any quiz", ok: ids.length >= 1 },
    { i: "⭐", n: "Perfect score", t: "Get 100% on a quiz", ok: ids.some(k => d.scores[k].score === d.scores[k].total) }
  ];
  const bg = document.getElementById("badges"); bg.innerHTML = "";
  badges.forEach(b => {
    const c = document.createElement("div"); c.className = "card badge" + (b.ok ? " got" : "");
    c.innerHTML = <span aria-hidden="true">${b.i}</span><strong></strong><small></small>;
    c.children[1].textContent = b.n; c.children[2].textContent = (b.ok ? "Earned: " : "Locked: ") + b.t;
    bg.appendChild(c);
  });
}
document.getElementById("reset").onclick = () => {
  if (confirm("Reset all your progress on this device?")) { store.set({ done: [], scores: {} }); render(); }
};
render();