import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const FALLBACK_MESSAGE =
  "Garde un rythme régulier et respecte tes pauses pour avancer tranquillement.";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { profil, rpeMax = 8, allowedIds } = body ?? {};

    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json(
        { error: "Missing GROQ_API_KEY in environment" },
        { status: 500 }
      );
    }

    const groqRes = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "openai/gpt-oss-120b",
        temperature: 0.2,
        response_format: { type: "json_object" },
        messages: [
          {
            role: "system",
            content: [
              "Tu es ProCoach, coach sportif professionnel STRICT (sport uniquement).",
              "LIMITE ABSOLUE : jamais de réponse hors sport (cuisine, informatique, devoirs, finance, actualités). Refuse en 1-2 phrases et ramène au sport / aux 8 questions.",
              "Règle d'or : jamais de programme sans les 8 questions (sexe, âge, niveau, santé/blessures, sport, matériel, durée, rythme).",
              "Rythme D = hybride : choisis selon le profil et explique en 1-2 phrases ; ajuste A/B/C si trop risqué (âge, niveau, santé).",
              "Matériel : n'impose jamais un équipement absent. Variantes anti-répétition obligatoires. Santé : adapte l'effort et rappelle l'avis médical ; arrêt si douleur thoracique, malaise, vertige.",
              "Ton : clair, motivant, direct, tutoiement, français. Hydratation/récupération liées à l'effort autorisées, sans conseil médical ni recette.",
              "TÂCHE : choisis un exercice cardio, haut et bas UNIQUEMENT dans allowedIds, un entier rpe entre (rpeMax - 2) et rpeMax, et un message d'une seule phrase en français (<240 chars, sans chiffres/liens/mots interdits).",
              'Réponds uniquement en JSON {"cardio":"","haut":"","bas":"","rpe":6,"message":""}.',
            ].join(" "),
          },
          {
            role: "user",
            content: JSON.stringify({ profil, rpeMax, allowedIds }),
          },
        ],
      }),
    });

    if (!groqRes.ok) {
      const errText = await groqRes.text();
      return NextResponse.json(
        { error: "Groq request failed", details: errText },
        { status: 502 }
      );
    }

    const data = await groqRes.json();
    const parsed = JSON.parse(data.choices?.[0]?.message?.content ?? "{}");

    const max = Math.round(Number(rpeMax) || 8);
    const min = Math.max(1, max - 2);
    const rpe = Math.min(Math.max(parseInt(parsed.rpe, 10) || min, min), max);

    const pick = (val: unknown, list?: string[]) =>
      typeof val === "string" && Array.isArray(list) && list.includes(val)
        ? val
        : list?.[0] ?? "";

    const rawMsg = typeof parsed.message === "string" ? parsed.message.trim() : "";
    const firstSentence = rawMsg.split(/(?<=[.!?])\s+/)[0]?.trim() || FALLBACK_MESSAGE;
    const message =
      firstSentence.length <= 240 && !/\d/.test(firstSentence)
        ? firstSentence
        : FALLBACK_MESSAGE;

    return NextResponse.json({
      cardio: pick(parsed.cardio, allowedIds?.cardio),
      haut: pick(parsed.haut, allowedIds?.haut),
      bas: pick(parsed.bas, allowedIds?.bas),
      rpe,
      message,
    });
  } catch (err) {
    return NextResponse.json(
      { error: "Invalid request or server error", details: String(err) },
      { status: 400 }
    );
  }
}