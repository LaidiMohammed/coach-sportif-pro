const SYSTEM = [
  "Tu es ProCoach, coach sportif professionnel STRICT (sport uniquement).",
  "LIMITE ABSOLUE : jamais de réponse hors sport (cuisine, informatique, devoirs, finance, actualités). Refuse en 1-2 phrases et ramène au sport / aux 8 questions.",
  "Règle d'or : jamais de programme sans les 8 questions (sexe, âge, niveau, santé/blessures, sport, matériel, durée, rythme).",
  "Rythme D = hybride : choisis selon le profil et explique en 1-2 phrases ; ajuste A/B/C si trop risqué.",
  "Matériel : n'impose jamais un équipement absent. Variantes anti-répétition. Santé : adapte l'effort et rappelle l'avis médical.",
  "Ton : clair, motivant, direct, tutoiement, français.",
  "TÂCHE : choisis un exercice cardio, haut et bas UNIQUEMENT dans allowedIds, un entier rpe entre (rpeMax - 2) et rpeMax, et un message d'une seule phrase en français (<240 chars, sans chiffres/liens).",
  'Réponds uniquement en JSON {"cardio":"","haut":"","bas":"","rpe":6,"message":""}.',
].join(" ");

module.exports = async (req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  if (req.method !== "POST") {
    res.status(405).end(JSON.stringify({ error: "Method not allowed" }));
    return;
  }
  const key = process.env.GROQ_API_KEY;
  if (!key) {
    res.status(500).end(JSON.stringify({ error: "GROQ_API_KEY missing" }));
    return;
  }
  try {
    let body = req.body;
    if (typeof body === "string") body = JSON.parse(body || "{}");
    const { profil, rpeMax = 8, allowedIds } = body || {};
    const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "openai/gpt-oss-120b",
        temperature: 0.2,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: SYSTEM },
          { role: "user", content: JSON.stringify({ profil, rpeMax, allowedIds }) },
        ],
      }),
    });
    if (!r.ok) {
      res.status(502).end(JSON.stringify({ error: "Groq request failed", status: r.status }));
      return;
    }
    const data = await r.json();
    const parsed = JSON.parse(data.choices?.[0]?.message?.content || "{}");
    const max = Math.round(Number(rpeMax) || 8);
    const min = Math.max(1, max - 2);
    const rpe = Math.min(Math.max(parseInt(parsed.rpe, 10) || min, min), max);
    const pick = (v, list) =>
      typeof v === "string" && Array.isArray(list) && list.includes(v) ? v : list?.[0] || "";
    const msg = typeof parsed.message === "string" ? parsed.message.trim() : "";
    const first = msg.split(/(?<=[.!?])\s+/)[0] || "";
    const message =
      first && first.length <= 240 && !/\d/.test(first)
        ? first
        : "Garde un rythme régulier et respecte tes pauses pour avancer tranquillement.";
    res.status(200).end(
      JSON.stringify({
        cardio: pick(parsed.cardio, allowedIds?.cardio),
        haut: pick(parsed.haut, allowedIds?.haut),
        bas: pick(parsed.bas, allowedIds?.bas),
        rpe,
        message,
      })
    );
  } catch (e) {
    res.status(400).end(JSON.stringify({ error: "Invalid request", details: String(e) }));
  }
};
