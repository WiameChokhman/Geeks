"""Recherche lexicale avec normalisation et synonymes.

Cette version est volontairement simple : elle permet d'étudier les limites
du keyword search avant d'introduire des embeddings/vector databases.
"""
import hashlib
import json
import re
import unicodedata
from pathlib import Path

POLICY_FILE = Path(__file__).parent / "data" / "policies.json"

SYNONYMS = {
    "parcel": "delivery shipment package",
    "package": "delivery shipment parcel",
    "forever": "delayed late taking long",
    "taking": "delayed late",
    "long": "delayed late",
    "refund": "refund reimbursement money back",
    "cryptocurrency": "crypto bitcoin digital currency",
    "damaged": "broken defective",
    "photos": "pictures images",
    "return": "returns exchange send back",
    "start": "begin initiate",
    "window": "period timeframe",
    "delivery": "shipment delivered",
    "support": "help customer service",
}

STOPWORDS = {
    "the", "a", "an", "is", "are", "do", "does", "what", "how",
    "my", "this", "to", "of", "and", "with", "i", "have", "for"
}

def normalize(text: str):
    text = unicodedata.normalize("NFKD", text.lower())
    text = "".join(c for c in text if not unicodedata.combining(c))
    text = re.sub(r"[^a-z0-9]+", " ", text)
    tokens = [t for t in text.split() if t not in STOPWORDS]
    expanded = set(tokens)
    for token in tokens:
        expanded.update(SYNONYMS.get(token, "").split())
    return expanded

def load_chunks():
    with POLICY_FILE.open(encoding="utf-8") as f:
        policies = json.load(f)

    chunks = []
    for policy in policies:
        # L'identifiant dépend du contenu : il change si le passage change.
        digest = hashlib.sha1(
            f'{policy["section"]}:{policy["content"]}'.encode("utf-8")
        ).hexdigest()[:10]
        chunks.append({
            "section": policy["section"],
            "title": policy["title"],
            "content": policy["content"],
            "source_id": f'source-{digest}'
        })
    return chunks

def search_chunks(query: str, top_k=4):
    query_terms = normalize(query)
    results = []
    for chunk in load_chunks():
        passage_terms = normalize(chunk["title"] + " " + chunk["content"])
        overlap = query_terms & passage_terms
        score = len(overlap) / max(len(query_terms), 1)
        if score > 0:
            results.append({
                **chunk,
                "keyword_score": round(score, 3),
                "matched_terms": sorted(overlap)
            })
    return sorted(results, key=lambda x: x["keyword_score"], reverse=True)[:top_k]
