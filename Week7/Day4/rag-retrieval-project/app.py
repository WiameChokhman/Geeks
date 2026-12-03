from flask import Flask, render_template, request, jsonify
from agent import answer_question, validate_citations
from retrieval import search_chunks

app = Flask(__name__)

@app.get("/")
def home():
    return render_template("index.html")

@app.post("/ask")
def ask():
    question = request.form.get("question", "").strip()
    answer, matches, order = answer_question(question)
    validation = validate_citations(answer, matches)
    return render_template(
        "index.html",
        question=question,
        answer=answer,
        matches=matches,
        order=order,
        validation=validation
    )

@app.get("/api/search")
def api_search():
    question = request.args.get("q", "")
    return jsonify(search_chunks(question))

if __name__ == "__main__":
    app.run(debug=True)
