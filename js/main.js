const B = document.body.dataset.base || "";

const store = {
  get() { try { return JSON.parse(localStorage.getItem("openpath")) || { done: [], scores: {} }; } catch (e) { return { done: [], scores: {} }; } },
  set(d) { try { localStorage.setItem("openpath", JSON.stringify(d)); } catch (e) {} }
};

const LOGO = '<svg width="46" height="42" viewBox="0 0 46 42" aria-hidden="true"><path d="M23 12C17 7 8 7 3 9v26c5-2 14-2 20 3 6-5 15-5 20-3V9c-5-2-14-2-20 3z" fill="#6c3fc0"/><path d="M23 12v26" stroke="#fff" stroke-width="2"/><path d="M23 1l2 4 4 .5-3 3 .8 4.2L23 10.5 19.2 12.7 20 8.5l-3-3 4-.5z" fill="#f5b942"/></svg>';

const skip = document.createElement("a");
skip.href = "#main"; skip.className = "skip"; skip.textContent = "Skip to main content";
document.body.prepend(skip);

document.getElementById("site-header").outerHTML = `
<header class="site-header"><div class="wrap">
  <a class="logo" href="${B}index.html" aria-label="OpenPath home">${LOGO}<span><b>OpenPath</b><small>Learn • Grow • Belong</small></span></a>
  <button class="menu-btn" id="menu-btn" aria-label="Open menu" aria-expanded="false">☰</button>
  <nav class="site-nav" id="site-nav" aria-label="Main">
    <a href="${B}index.html">Home</a>
    <a href="${B}pages/learning.html">Learn</a>
    <a href="${B}pages/activities.html">Activities</a>
    <a href="${B}pages/assistant.html">AI Assistant</a>
    <a href="${B}pages/progress.html">Progress</a>
    <a href="${B}index.html#about">About</a>
    <a href="${B}index.html#contact">Contact</a>
  </nav>
  <form class="search" id="search-form" role="search"><input id="search-input" type="search" placeholder="Search…" aria-label="Search the site" list="search-list"><datalist id="search-list"><option value="lessons"><option value="quiz"><option value="ai"><option value="progress"><option value="contact"></datalist></form>
</div></header>`;

document.getElementById("site-footer").outerHTML = `
<footer class="site-footer"><div class="wrap">
  <a class="logo" href="${B}index.html">${LOGO}<span><b>OpenPath</b><small>Learn • Grow • Belong</small></span></a>
  <div class="foot-links"><a href="${B}index.html">Home</a><a href="${B}pages/learning.html">Learn</a><a href="${B}pages/activities.html">Activities</a><a href="${B}pages/assistant.html">AI Assistant</a><a href="${B}pages/progress.html">Progress</a></div>
  <div class="news"><strong>Stay updated</strong>
    <form id="news-form"><label class="sr" for="news-email">Email</label><input id="news-email" type="email" placeholder="Enter your email" required><button class="btn small" type="submit">Subscribe</button></form>
    <div class="msg" id="news-msg" role="status"></div></div>
</div><div class="copy">© 2026 OpenPath. All rights reserved. | Learn without limits ♥️</div></footer>`;

const here = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll("#site-nav a").forEach(a => {
  const f = a.getAttribute("href").split("/").pop();
  if (f === here && !f.includes("#")) a.classList.add("active");
});

const nav = document.getElementById("site-nav"), mb = document.getElementById("menu-btn");
mb.onclick = () => { const o = nav.classList.toggle("open"); mb.setAttribute("aria-expanded", o); };

document.getElementById("search-form").onsubmit = e => {
  e.preventDefault();
  const v = document.getElementById("search-input").value.toLowerCase();
  const map = [["lesson", "pages/learning.html"], ["learn", "pages/learning.html"], ["quiz", "pages/activities.html"], ["activit", "pages/activities.html"], ["ai", "pages/assistant.html"], ["assist", "pages/assistant.html"], ["progress", "pages/progress.html"], ["badge", "pages/progress.html"], ["contact", "index.html#contact"], ["about", "index.html#about"]];
  const hit = map.find(m => v.includes(m[0]));
  if (hit) location.href = B + hit[1]; else alert("No match. Try: lessons, quiz, ai, progress, contact.");
};

document.getElementById("news-form").onsubmit = e => {
  e.preventDefault();
  try { localStorage.setItem("openpath-email", document.getElementById("news-email").value); } catch (x) {}
  document.getElementById("news-msg").textContent = "Thanks! Your email was saved on this device (demo, no emails are sent).";
  e.target.reset();
};

const cf = document.getElementById("contact-form");
if (cf) cf.onsubmit = e => {
  e.preventDefault();
  const list = JSON.parse(localStorage.getItem("openpath-feedback") || "[]");
  list.push({ name: cf.name.value, email: cf.email.value, message: cf.message.value, date: new Date().toISOString() });
  try { localStorage.setItem("openpath-feedback", JSON.stringify(list)); } catch (x) {}
  document.getElementById("contact-msg").textContent = "Thank you! Your feedback was saved on this device.";
  cf.reset();
};