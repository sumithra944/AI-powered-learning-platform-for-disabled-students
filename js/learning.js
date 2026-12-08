const listEl = document.getElementById("lesson-list");
const viewEl = document.getElementById("lesson-view");
let current = null;

function renderList() {
  const done = store.get().done;
  listEl.innerHTML = "";
  LESSONS.forEach(l => {
    const b = document.createElement("button");
    b.textContent = ${l.icon} ${l.title}${done.includes(l.id) ? "  ✓" : ""};
    if (current === l.id) b.classList.add("on");
    b.onclick = () => show(l.id);
    listEl.appendChild(b);
  });
}

function show(id) {
  current = id;
  const l = LESSONS.find(x => x.id === id);
  const done = store.get().done.includes(id);
  viewEl.innerHTML = "";
  const box = document.createElement("div");
  box.className = "lesson-text"; box.setAttribute("data-readable", "");
  const h = document.createElement("h2"); h.textContent = l.title; box.appendChild(h);
  l.text.forEach(t => { const p = document.createElement("p"); p.textContent = t; box.appendChild(p); });
  viewEl.appendChild(box);
  const row = document.createElement("div"); row.className = "row";
  const listen = document.createElement("button"); listen.className = "btn ghost"; listen.textContent = "🔊 Listen to lesson";
  listen.onclick = () => speakText(l.title + ". " + l.text.join(" "));
  const mark = document.createElement("button"); mark.className = "btn";
  mark.textContent = done ? "✓ Completed (tap to undo)" : "Mark as complete";
  mark.onclick = () => {
    const d = store.get();
    d.done = d.done.includes(id) ? d.done.filter(x => x !== id) : [...d.done, id];
    store.set(d); show(id);
  };
  const quiz = document.createElement("a"); quiz.className = "btn ghost"; quiz.href = "activities.html#" + id; quiz.textContent = "Take the quiz";
  row.append(listen, mark, quiz); viewEl.appendChild(row);
  renderList();
}

renderList();
show(location.hash.slice(1) && LESSONS.some(l => l.id === location.hash.slice(1)) ? location.hash.slice(1) : LESSONS[0].id);