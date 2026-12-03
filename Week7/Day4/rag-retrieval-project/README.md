# RAG and Retrieval — Answering with Supporting Evidence

Projet pédagogique Flask couvrant les 8 exercices. Les politiques et la commande sont fictives.

## 1. Installation

Python 3.10+ recommandé.

```bash
python -m venv venv
```

Windows :
```bash
venv\\Scripts\\activate
```

macOS / Linux :
```bash
source venv/bin/activate
```

Installer les dépendances et lancer :
```bash
pip install -r requirements.txt
python app.py
```

Ouvrir http://127.0.0.1:5000

## 2. Architecture

- `app.py` : interface Flask et endpoint HTTP.
- `retrieval.py` : chargement des politiques, normalisation, synonymes et scoring.
- `agent.py` : réponses contrôlées, données de commande et vérification des citations.
- `orders.py` : simulation d'une API de commandes.
- `data/policies.json` : base documentaire fictive.
- `templates/index.html` et `static/style.css` : interface web.

## 3. Tester les exercices

### Exercice 1 — Inspect retrieval before generation

Dans un terminal, à la racine du projet :

```bash
python -c "from retrieval import search_chunks; queries=['return window after delivery','refund processing approved item','damaged item photos','delayed delivery support']; [print('QUERY:', q, *[(m['section'],m['keyword_score'],m['source_id']) for m in search_chunks(q)], sep='\\n') for q in queries]"
```

Interprétation attendue :
- `return window...` → `returns` contient délai et conditions.
- `refund processing...` → `refunds` contient le délai de traitement après approbation et inspection.
- `damaged item photos` → `damaged_items` contient le délai de signalement et les photos demandées.
- `delayed delivery support` → `delayed_delivery` contient la condition de suivi sans mise à jour et le contact support.

Le score mesure un recouvrement lexical, pas la vérité ni la qualité sémantique.

### Exercice 2 — Ask a supported question

Dans l'interface, demander :

`How long do I have to start a return request?`

Vérifier :
- 14 jours ;
- le calcul commence après la livraison ;
- article inutilisé, emballage d'origine et preuve d'achat ;
- citation `[source:source-...]`.

### Exercice 3 — Ask an unsupported question

Demander :

`Does this store accept cryptocurrency refunds?`

Résultat attendu : le système indique que les documents ne contiennent pas cette information. Il ne prétend pas que les remboursements en cryptomonnaie sont interdits.

### Exercice 4 — Combine order data and policy information

Demander :

`Check order A104 and explain what the delivery-delay policy says.`

Comparer :
- la commande A104 : expédiée, en transit ;
- la politique : contacter le support si le suivi n'a pas été actualisé pendant 5 jours ouvrables ;
- la date estimée est absente : le système ne peut donc pas affirmer que la date prévue est dépassée.

### Exercice 5 — Change a policy

Dans `data/policies.json`, remplacer `14 days` par `21 days`.

Arrêter Flask (`Ctrl+C`) puis relancer :

```bash
python app.py
```

Poser à nouveau la question de l'exercice 2. Le texte et l'identifiant `source-...` doivent changer, car l'identifiant est calculé à partir du contenu. Aucun entraînement de modèle n'est effectué.

### Exercice 6 — Expose a keyword-search weakness

Comparer dans l'interface ou dans Python :

```python
from retrieval import search_chunks

for q in ["My parcel is taking forever. What now?",
          "delayed delivery support"]:
    print("\\nQUERY:", q)
    for result in search_chunks(q):
        print(result["section"], result["keyword_score"], result["matched_terms"])
```

La normalisation et le dictionnaire de synonymes rapprochent `parcel`, `forever`, `delayed` et `delivery`. Cette amélioration reste limitée : un dictionnaire ne comprend pas toutes les formulations. Tester les quatre requêtes de l'exercice 1 après chaque modification pour détecter les régressions.

### Exercice 7 — Inspect citation support

Prendre la réponse de l'exercice 2 et ouvrir le passage `returns` affiché sous « Passages récupérés ».

Questions :
1. Le passage contient-il la règle des 14 jours ? Oui.
2. Les conditions sont-elles conservées ? Oui : article inutilisé, emballage d'origine, preuve d'achat.
3. La réponse ajoute-t-elle un détail absent ? Vérifier chaque affirmation par rapport au passage.

Une citation valide par identifiant ne garantit pas, à elle seule, que le passage prouve toute la phrase.

### Exercice 8 — Test the identifier checker

```python
from agent import cited_source_ids

answer = "The policy allows this. [source:invented-policy]"
available = {"real-policy"}
unknown = cited_source_ids(answer) - available
print(unknown)
```

Résultat attendu :

```python
{'invented-policy'}
```

Ce test vérifie uniquement l'appartenance de l'identifiant à la liste des sources disponibles, pas le support factuel de la réponse.

## 4. Tester la recherche via API

Avec Flask lancé, ouvrir :

`http://127.0.0.1:5000/api/search?q=delayed%20delivery%20support`

L'endpoint renvoie les passages récupérés au format JSON.

## 5. Limites pédagogiques

- Le moteur actuel est une recherche lexicale, pas une base vectorielle.
- La génération est déterministe et basée sur des règles pour rendre les tests reproductibles.
- Pour une version avancée, remplacer le scoring lexical par des embeddings et une base vectorielle (FAISS, Chroma ou pgvector), puis connecter un LLM tout en conservant les citations et la validation.
