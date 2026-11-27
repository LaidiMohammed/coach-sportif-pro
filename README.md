# ProCoach — Coach Sportif Pro (IA)

**Nom de l'IA : `ProCoach`.** Coach sportif IA **strict** : sport uniquement, **8 questions** obligatoires, programme en **tableaux** (Cardio + Résistance Upper/Lower), anti-répétition, échauffement/récupération, **cycle 1 ou 2 mois** + **petite modification**, suivi, **sécurité** (pas de conseil médical), **mascotte 3D**.

Squelette de projet. Voir **[FICHE-TECHNIQUE.md](FICHE-TECHNIQUE.md)**.

## Contenu

- `agent/instructions.md` — system prompt (ton `coach instructions.txt`, UTF-8, original conservé en `instructions.original.txt`)
- `agent/knowledge-base.md` — **Base V6** (ton `coach base de connaissance.md`)
- `agent/description.txt` — description courte
- `docs/` — présentation V5 (pptx) + schéma d'architecture (`fonctionemment-architecture.jfif`)
- `web/` — squelette chatbot
- `src/forms/` — formulaire **8 questions** → mapping
- `src/llm/` — adaptateur **Gemini ⇄ Groq** (clé **côté serveur**)
- `src/mascot3d/` — **3D coach** (`.glb/.gltf`, style COGITO + mascotte Sakeena ; déposer `coach3d.glb`)

## Domaine

Suggestion : **`procoach.app`** (voir fiche technique ; disponibilité à vérifier chez un registrar).

## Lancer (squelette)

Voir `web/`. Clé API dans `.env` **côté serveur**, jamais exposée au client. `.env.example` à copier.

> ⚠️ Projet de bien-être sportif. **Pas un conseil médical.** En cas de maladie/blessure : valider avec un médecin ; arrêter si douleur thoracique, malaise, vertige, essoufflement anormal.
