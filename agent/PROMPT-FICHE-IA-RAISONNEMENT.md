# PROMPT — Fiche technique : limites du raisonnement IA

> Objectif : générer une fiche technique claire, sourcée et honnête sur ce que l'IA peut / ne peut pas faire en raisonnement, et où vérifier.

---

## 1. Prompt prêt à l'emploi (à copier dans une IA)

```
Tu es un rédacteur technique. Rédige en français une FICHE TECHNIQUE intitulée
« Limites du raisonnement des modèles de langage (LLM) ».

Contraintes :
- Public : développeurs et chefs de produit. Ton neutre, précis, sans hype.
- Longueur : 1 200 à 1 800 mots, avec sommaire, tableaux et exemples.
- Structure OBLIGATOIRE :
  1. Définition : ce qu'est (et n'est pas) le « raisonnement » d'un LLM.
  2. Ce que le modèle fait réellement (prédiction du token suivant, attention, probabilités).
  3. Capacités réelles : synthèse, déduction simple, code, planification courte.
  4. LIMITES (une sous-section chacune, avec un exemple concret) :
     - Hallucinations / confabulations
     - Absence de vérité interne (pas de base de connaissances fiable en temps réel)
     - Fenêtre de contexte et perte d'information en milieu de texte
     - Raisonnement multi-étapes fragile (erreurs en cascade)
     - Biais d'entraînement et refus excessifs / insuffisants
     - Non-déterminisme (température) et reproductibilité
     - Coût, latence et dépendance à un fournisseur (ex. Groq, OpenAI)
     - Pas de mémoire persistante entre sessions sans stockage externe
  5. Comment MITIGER : grounded generation / RAG, contraintes de sortie (JSON schema),
     validation côté serveur, température basse, few-shot, revue humaine, tests.
  6. Cas d'usage de ProCoach : pourquoi un programme sportif doit être CALCULÉ
     (règles déterministes) et non seulement « généré » par le LLM.
  7. Sources fiables (URLs) : papers arXiv, docs officielles (OpenAI, Anthropic,
     Google, Groq), articles de recherche sur les hallucinations.
  8. Glossaire (10 termes max).

Règles de style :
- Chaque limite est illustrée par un mini-exemple « entrée → sortie erronée → correction ».
- Aucune affirmation sans source ou sans mention « à vérifier ».
- Terminer par une checklist de 10 points pour auditer un système IA.
```

---

## 2. Ce que la fiche doit conclure (idées clés à retenir)

| Vrai | Faux / à nuancer |
|---|---|
| Le LLM prédit le token suivant. | « L'IA pense comme un humain. » |
| Il peut raisonner sur quelques étapes. | « Il peut garantir un résultat exact. » |
| Il peut halluciner avec assurance. | « S'il écrit avec confiance, c'est juste. » |
| Le contexte est limité (tokens). | « Il se souvient de tout éternellement. » |
| On réduit les erreurs par RAG + validation. | « Un meilleur prompt suffit à tout. » |

---

## 3. Où trouver les sources (vérifiables)

| Sujet | Source |
|---|---|
| Hallucinations | `arxiv.org` — revue « Survey of Hallucination in Natural Language Generation » |
| Raisonnement / scaling | `arxiv.org` — « Chain-of-Thought Prompting Elicits Reasoning in LLMs » |
| Failles multi-étapes | `arxiv.org` — études sur « compositional generalization » |
| Fenêtre de contexte | Docs officielles OpenAI / Anthropic / Google (limites de tokens) |
| Bonnes pratiques | `platform.openai.com/docs/guides`, `docs.anthropic.com`, `console.groq.com/docs` |
| Évaluations | `huggingface.co` (LED, benchmarks), `paperswithcode.com` |
| Sécurité IA | `owasp.org` — OWASP Top 10 for LLM Applications |

---

## 4. Application directe à ProCoach

- Le **calcul du programme est déterministe** (règles Base V6 : RPE, séries, variantes, plafonds santé).
- Le **LLM ne choisit que dans une liste fermée** (`allowedIds`), avec `rpe` borné et `message` validé côté serveur (`app/api/coach/route.ts`).
- C'est exactement la mitigation « sortie contrainte + validation serveur » décrite dans la fiche.
