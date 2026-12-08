// Cloudflare Worker: keeps your Gemini API key secret.
// Set the secret with:  npx wrangler secret put GEMINI_API_KEY
const MODEL = "gemini-2.5-flash"; // check Google AI Studio for the current free model name

export default {
  async fetch(request, env) {
    const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type" };
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    if (request.method !== "POST") return new Response("Use POST", { status: 405, headers: cors });
    try {
      const { message, level } = await request.json();
      if (!message || message.length > 1000) return new Response(JSON.stringify({ error: "Invalid message" }), { status: 400, headers: cors });
      const system = `You are OpenPath, a kind tutor for students, including students with disabilities. Explain in simple, short sentences with one example. The student level is ${level || "beginner"}. Only answer educational questions.`;
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
        body: JSON.stringify({ systemInstruction: { parts: [{ text: system }] }, contents: [{ role: "user", parts: [{ text: message }] }] })
      });
      const data = await r.json();
      const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!reply) return new Response(JSON.stringify({ error: "No answer" }), { status: 502, headers: cors });
      return new Response(JSON.stringify({ reply }), { headers: { ...cors, "Content-Type": "application/json" } });
    } catch (e) {
      return new Response(JSON.stringify({ error: "Server error" }), { status: 500, headers: cors });
    }
  }
};
