(function () {
  const KEY = "openpath-a11y";
  let s = { size: 1, contrast: false, reading: false };
  try { s = Object.assign(s, JSON.parse(localStorage.getItem(KEY))); } catch (e) {}

  const bar = document.createElement("div");
  bar.className = "a11y-bar";
  bar.innerHTML = `<div class="wrap" role="toolbar" aria-label="Accessibility tools"><strong>Accessibility</strong>
    <button id="a-dec" aria-label="Decrease text size">A−</button>
    <button id="a-inc" aria-label="Increase text size">A+</button>
    <button id="a-con" aria-pressed="false">High contrast</button>
    <button id="a-read" aria-pressed="false">Reading mode</button>
    <button id="a-speak">🔊 Read aloud</button>
    <button id="a-stop">Stop</button></div>`;
  document.querySelector(".site-header").after(bar);

  function apply() {
    document.documentElement.style.setProperty("--fs", s.size);
    document.body.classList.toggle("high-contrast", s.contrast);
    document.body.classList.toggle("reading-mode", s.reading);
    document.getElementById("a-con").setAttribute("aria-pressed", s.contrast);
    document.getElementById("a-read").setAttribute("aria-pressed", s.reading);
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {}
  }
  document.getElementById("a-dec").onclick = () => { s.size = Math.max(0.85, +(s.size - 0.1).toFixed(2)); apply(); };
  document.getElementById("a-inc").onclick = () => { s.size = Math.min(1.6, +(s.size + 0.1).toFixed(2)); apply(); };
  document.getElementById("a-con").onclick = () => { s.contrast = !s.contrast; apply(); };
  document.getElementById("a-read").onclick = () => { s.reading = !s.reading; apply(); };

  window.speakText = function (text) {
    if (!("speechSynthesis" in window)) { alert("Your browser does not support text-to-speech."); return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.95;
    speechSynthesis.speak(u);
  };
  document.getElementById("a-speak").onclick = () => {
    const sel = String(window.getSelection());
    const el = document.querySelector("[data-readable]") || document.getElementById("main");
    window.speakText(sel || el.innerText);
  };
  document.getElementById("a-stop").onclick = () => { if ("speechSynthesis" in window) speechSynthesis.cancel(); };
  apply();
})();