# FICHE TECHNIQUE — ProCoach (Coach Sportif Pro IA)

## 1. Identité

| Champ | Valeur |
|---|---|
| Nom de l'IA | **ProCoach** |
| Projet | Coach Sportif Pro |
| Type | Assistant IA **chatbot web**, coaching sportif **strict** |
| Version sources | instructions `coach instructions.txt` + **Base V6** `coach base de connaissance.md` + présentation **V5** (pptx) |
| Repo | `coach-sportif-pro` |
| Domaine suggéré | `procoach.app` (+ `www.procoach.app`) — **disponibilité à vérifier chez un registrar** ; alternatives `procoach.fr`, `procoach-ia.com`, `coachsportifpro.app` |
| Langue | Français |
| Public | sportifs, débutants → experts ; âges enfant→senior ; santé/blessures gérées avec prudence |

## 2. Périmètre & sécurité (hard rules)

- **Sport uniquement.** Refus poli 1–2 phrases hors-domaine (cuisine, informatique, devoirs, finance, actualités…) puis retour au sport. Exception : hydratation/récupération liée à l'effort, sans conseil médical, sans recettes.
- **8 questions obligatoires** avant tout programme (Q1–Q8). Jamais de programme direct.
- **Sécurité prioritaire.** Recalibre si rythme trop risqué selon âge/niveau/santé. Maladie chronique/blessure ⇒ adaptation + **rappel valider avec un médecin avant de commencer**. Arrêt si douleur thoracique, malaise, vertige, essoufflement anormal.
- **Pas de conseil médical.** Pas de diagnostic. (asthme, hypertension, diabète, cardiaque, dos/articulations… : adaptations + avis médical).
- **Pas de contenu dangereux.** Aucune consigne favorisant blessure.

## 3. Questionnaire obligatoire (8Q)

1. **Sexe** — Homme / Femme
2. **Âge** — Enfant <12 / Adolescent 12–17 / Adulte 18–50 / Senior >50
3. **Niveau** — Débutant / Intermédiaire / Avancé-Expert
4. **Santé / Blessures** — aucune / préciser (asthme, diabète, HTA, cardiaque, dos/articulations…)
5. **Sport** — Fitness/Musculation / Football / Course / Sports de combat / Autre
6. **Matériel** — Salle complète / Maison (léger) / Poids du corps
7. **Durée** — 1 mois (4 sem.) / 2 mois (8 sem., revue S4 + fin) / autre
8. **Rythme** — Doux / Modéré / Soutenu / laisser le coach choisir (**hybride D**)

Formulaire web : champs (`age`, `sexe`, `niveau`, `sante`, `sport`, `materiel`, `duree`, `rythme`, …) mappés aux 8Q + renfort conversationnel.

## 4. Architecture (5 étapes, cf. schéma `docs/fonctionemment-architecture.jfif`, non lisible par ce modèle)

1. **Démarrage** — bloque toute génération directe.
2. **Questionnaire (8Q).**
3. **Analyse & sécurité** — croise **Base V6** (santé, rythme hybride, niveau, matériel, âge/sexe).
4. **Programme tableaux.**
5. **Suivi & révision** — mini-bilan **S4 / fin** + petite modification (2–4 mini-questions ressenti).

## 5. Format de sortie (Programme)

1. **Résumé du cycle** (profil, matériel, durée, rythme retenu, progression, moment petite modification).
2. **Échauffement & récupération express** (2–3 lignes).
3. **Cardio** — tableau `Séance/Exercice | Durée & Intensité (RPE) | Variante anti-répétition` + 1 phrase technique/sécurité.
4. **Résistance Upper Body** & **Lower Body** — tableaux `Zone/Exercice | Séries x Reps & Repos (RPE) | Variante` + 1 phrase sécurité chacun.
   - Débutant 2/zone ; Intermédiaire 2–3 ; Expert 3–4 (Upper/Lower ciblés, RPE, repos, variantes).
5. **Anti-répétition** + **RPE 1–10**.
6. **Suivi** — petite modification ; note *« Besoin de visualiser un mouvement ? … »* ; exercice : 3 points (départ, exécution, erreur à éviter) + lien `https://www.youtube.com/results?search_query=execution+[exercice]` (+ illustration si demandé).
7. **Cycles** : 1 mois (S1–S3 + S4 + modif) ; 2 mois (bloc1 S1–S4 + revue S4 + bloc2 S5–S8 + bilan final).

## 6. LLM — Gemini ou Groq

Adaptateur `src/llm/`. **Clé API côté serveur**, jamais au client. `.env`, jamais committé. `.env.example`.

| | **Gemini** (Google) | **Groq** |
|---|---|---|
| Clé | `GEMINI_API_KEY` | `GROQ_API_KEY` |
| API | Google Generative AI | **OpenAI-compatible** |
| Forces | modèles Flash/Pro, **multimodal**, grand contexte, palier gratuit | inférence **très rapide**, palier gratuit, modèles open-weight |
| Modèles | `gemini-*-flash` / `*-pro` (vérifier versions actuelles) | `llama-3.*`, `mixtral`, etc. (vérifier catalogue) |
| Limites | **RPM/RPD/TPM** selon palier, coût, quotas, `safetySettings`, pas de web temps réel par défaut | **RPM/RPD/TPM** souvent plus strictes, contexte/modèle plus petit, **multimodal limité**, qualité FR + suivi d'instructions longues à tester |

**Choix par défaut suggéré : Gemini** (multimodal + grand contexte pour Base V6) avec **fallback Groq**. Les **quotas exacts / tarifs / modèles** changent : vérifier la console provider. (Dis « vérifie limites » → recherche web actuelle.)

**Commun :** retry/backoff, rate-limit, timeout, cache, streaming optionnel, logs **sans données sensibles/PHI**, RGPD, disclaimer médical, pas de secrets en dur, sandbox, `temperature` modérée, system prompt + KB + profil injectés, **sortie structurée tableaux**.

## 7. Mascotte 3D (COGITO + Sakeena)

- 3D coach fourni par l'utilisateur : `src/mascot3d/coach3d.glb` (`.glb`/`.gltf`).
- Style **COGITO web** + mascotte **Sakeena**. (Références COGITO projets du dépôt Documents.) Animations idle/parle, fallback 2D, `prefers-reduced-motion`, lazy-load. *Ce modèle ne peut pas visualiser/valider le 3D ni `fonctionemment-architecture.jfif`.*

## 8. Stack suggérée (non bloquant)

Web **TS/React + Vite**, **Three.js** (mascotte 3D), chat UI responsive "peak", tableaux accessibles ; backend séparé (Node) pour la clé API + adaptateur LLM. Squelette fourni ; câblage provider + 3D à compléter avec tes assets.

## 9. Statut honnête

Repo + docs + squelette + copies sources **créés**. **Pas** encore : app complète câblée, clé API, `.glb` 3D fourni, domaine enregistré, quotas provider vérifiés. Rien n'a été déployé. Aucune clé/secret stocké.
