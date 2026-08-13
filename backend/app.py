import os
from flask import Flask, request, jsonify
from flask_cors import CORS
from nlp_engine import FAQEngine, load_faqs

app = Flask(__name__)
CORS(app)

# Initialize NLP FAQ Engine
script_dir = os.path.dirname(os.path.abspath(__file__))
faq_path = os.path.join(script_dir, "faq.json")
engine = FAQEngine(faq_path=faq_path)
raw_faqs = load_faqs(faq_path)

@app.route("/api/health", methods=["GET"])
def health_check():
    return jsonify({
        "status": "online",
        "system": "Apex AI Engine",
        "algorithm": "Word (1-2 gram) + Char (3-5 gram) TF-IDF & Cosine Similarity",
        "total_faqs": len(raw_faqs)
    })

@app.route("/api/categories", methods=["GET"])
def get_categories():
    categories = {}
    for faq in raw_faqs:
        cat = faq["category"]
        if cat not in categories:
            categories[cat] = []
        categories[cat].append(faq["question"])
    
    return jsonify({
        "categories": [
            {
                "name": cat,
                "count": len(q_list),
                "questions": q_list
            }
            for cat, q_list in categories.items()
        ]
    })

@app.route("/api/faqs", methods=["GET"])
def get_faqs():
    category = request.args.get("category")
    if category:
        filtered = [f for f in raw_faqs if f["category"].lower() == category.lower()]
        return jsonify({"faqs": filtered})
    return jsonify({"faqs": raw_faqs})

@app.route("/api/ask", methods=["POST"])
def ask_question():
    data = request.get_json() or {}
    user_question = data.get("question", "").strip()

    if not user_question:
        return jsonify({"error": "Question is required"}), 400

    # Call existing NLP engine
    match_result = engine.find_best_match(user_question)
    
    if match_result is None:
        return jsonify({
            "matched": False,
            "score": 0.0,
            "question": None,
            "answer": None,
            "category": None,
            "suggestions": []
        })

    # Get suggestions for alternative or low-confidence fallback
    suggestions = engine.get_suggestions(user_question, limit=4)
    
    # Format confidence rating (HIGH >= 0.45, MEDIUM >= 0.25, LOW < 0.25)
    score = match_result.get("score", 0.0)
    if score >= 0.45:
        confidence_level = "HIGH"
    elif score >= 0.25:
        confidence_level = "MEDIUM"
    else:
        confidence_level = "LOW"

    response = {
        "matched": match_result["matched"],
        "score": round(match_result["score"], 4),
        "confidence_percentage": round(match_result["score"] * 100, 1),
        "confidence_level": confidence_level,
        "question": match_result["question"],
        "answer": match_result["answer"],
        "category": match_result["category"],
        "suggestions": suggestions
    }

    return jsonify(response)

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
