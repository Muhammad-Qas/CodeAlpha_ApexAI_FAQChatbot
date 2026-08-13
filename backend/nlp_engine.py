import json
import re

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity


def load_faqs(file_path="faq.json"):
    """Load FAQ knowledge base."""
    with open(file_path, "r", encoding="utf-8") as file:
        return json.load(file)


def preprocess_text(text):
    """Normalize text for NLP matching."""
    text = text.lower()

    # Remove punctuation
    text = re.sub(r"[^a-z0-9\s]", " ", text)

    # Normalize whitespace
    text = re.sub(r"\s+", " ", text)

    return text.strip()


class FAQEngine:

    def __init__(self, faq_path="faq.json"):

        self.faqs = load_faqs(faq_path)

        self.questions = [
            preprocess_text(faq["question"])
            for faq in self.faqs
        ]

        # ------------------------------------------
        # WORD-LEVEL TF-IDF
        # ------------------------------------------

        self.word_vectorizer = TfidfVectorizer(
            ngram_range=(1, 2),
            stop_words="english",
            sublinear_tf=True
        )

        self.word_vectors = self.word_vectorizer.fit_transform(
            self.questions
        )

        # ------------------------------------------
        # CHARACTER-LEVEL TF-IDF
        # ------------------------------------------

        self.char_vectorizer = TfidfVectorizer(
            analyzer="char_wb",
            ngram_range=(3, 5),
            sublinear_tf=True
        )

        self.char_vectors = self.char_vectorizer.fit_transform(
            self.questions
        )

    # ------------------------------------------
    # FIND BEST FAQ
    # ------------------------------------------

    def find_best_match(self, user_question, threshold=0.18):

        cleaned_question = preprocess_text(user_question)

        if not cleaned_question:
            return None

        # Convert user question into vectors
        user_word_vector = self.word_vectorizer.transform(
            [cleaned_question]
        )

        user_char_vector = self.char_vectorizer.transform(
            [cleaned_question]
        )

        # Calculate word similarity
        word_scores = cosine_similarity(
            user_word_vector,
            self.word_vectors
        )[0]

        # Calculate character similarity
        char_scores = cosine_similarity(
            user_char_vector,
            self.char_vectors
        )[0]

        # Combine both similarity scores
        combined_scores = (
            (word_scores * 0.65) +
            (char_scores * 0.35)
        )

        best_index = combined_scores.argmax()

        best_score = float(combined_scores[best_index])

        # ------------------------------------------
        # LOW CONFIDENCE PROTECTION
        # ------------------------------------------

        if best_score < threshold:

            return {
                "matched": False,
                "score": best_score,
                "question": None,
                "answer": None,
                "category": None
            }

        best_faq = self.faqs[best_index]

        return {
            "matched": True,
            "score": best_score,
            "question": best_faq["question"],
            "answer": best_faq["answer"],
            "category": best_faq["category"]
        }

    # ------------------------------------------
    # GET SUGGESTIONS
    # ------------------------------------------

    def get_suggestions(self, user_question, limit=3):

        cleaned_question = preprocess_text(user_question)

        if not cleaned_question:
            return []

        user_word_vector = self.word_vectorizer.transform(
            [cleaned_question]
        )

        user_char_vector = self.char_vectorizer.transform(
            [cleaned_question]
        )

        word_scores = cosine_similarity(
            user_word_vector,
            self.word_vectors
        )[0]

        char_scores = cosine_similarity(
            user_char_vector,
            self.char_vectors
        )[0]

        combined_scores = (
            (word_scores * 0.65) +
            (char_scores * 0.35)
        )

        ranked_indices = combined_scores.argsort()[::-1][:limit]

        return [
            {
                "question": self.faqs[index]["question"],
                "score": float(combined_scores[index]),
                "category": self.faqs[index]["category"]
            }
            for index in ranked_indices
        ]
