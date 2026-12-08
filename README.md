OpenPath: Learn • Grow • Belong
An inclusive learning website built with HTML, CSS and vanilla JavaScript.
Features (all working)
Accessible learning: text size, high contrast, reading mode, read aloud (Web Speech API), keyboard navigation, skip link.
Interactive learning: 3 lessons, 3 quizzes, instant explanations, score.
AI assistant: real AI through a Cloudflare Worker (Gemini). Without the Worker it runs in clearly labelled demo mode with canned answers (not real AI).
Progress: completed lessons, quiz scores, percentage and badges saved in Local Storage.
Run locally
Open the folder in VS Code, right-click index.html, choose Open with Live Server.
Enable real AI (optional)
Create a free key at Google AI Studio.
Create a free Cloudflare account, then create a Worker and paste worker/index.js.
Add the key as a secret named GEMINI_API_KEY (Worker settings, Variables and Secrets).
Copy the Worker URL into WORKER_URL in js/ai-assistant.js. Never put the API key in any file in this repository.
Deploy
GitHub repository, then Settings, Pages, Deploy from branch main, folder / (root).
Notes
Testimonials on the home page are sample text for design.
Contact and newsletter forms save only in your browser (no email is sent).
Optional: add images/hero.png to replace the hero illustration.