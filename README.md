# 🤖 Apex AI Support

<p align="center">
  <img src="screenshots/home.png" alt="Apex AI Support" width="100%">
</p>

<h3 align="center">Intelligent FAQ Assistant powered by NLP</h3>

<p align="center">
  A modern AI-powered customer support chatbot that understands natural-language questions and finds the most relevant FAQ using TF-IDF and Cosine Similarity.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.x-blue?style=for-the-badge&logo=python&logoColor=white">
  <img src="https://img.shields.io/badge/Flask-REST%20API-black?style=for-the-badge&logo=flask&logoColor=white">
  <img src="https://img.shields.io/badge/React-Vite-61DAFB?style=for-the-badge&logo=react&logoColor=white">
  <img src="https://img.shields.io/badge/NLP-TF--IDF-2563EB?style=for-the-badge">
  <img src="https://img.shields.io/badge/Similarity-Cosine-0EA5E9?style=for-the-badge">
</p>

---

## 📌 Overview

**Apex AI Support** is a portfolio-grade FAQ chatbot developed for **CodeAlpha Artificial Intelligence Internship — Task 2**.

The application combines a Python NLP engine with a modern React interface to create an intelligent customer-support experience.

Instead of requiring users to enter the exact wording stored in the FAQ database, the system analyzes the user's question and searches for the most similar FAQ using:

- TF-IDF Vectorization
- Cosine Similarity
- Confidence scoring
- FAQ category matching
- Intelligent low-confidence handling

The project is intentionally designed as a complete web application rather than a basic chatbot demo.

---

## 📸 Screenshots

### 🏠 Home
![Apex AI Support Home](screenshots/home.png)

### 💬 Successful Chat
![Successful Chat](screenshots/chat-success.png)

### 🧠 Smart Match
![Smart Match](screenshots/smart-match.png)

### 📂 FAQ Categories
![FAQ Categories](screenshots/categories.png)

### ⚠️ Low Confidence
![Low Confidence](screenshots/low-confidence.png)

---

## ✨ Key Features

| Feature | Description |
|---|---|
| 🤖 Intelligent FAQ Chatbot | Answers questions using a curated FAQ knowledge base |
| 🧠 NLP Matching | Uses TF-IDF text representation |
| 📐 Cosine Similarity | Finds the most relevant FAQ |
| 🎯 Confidence Scoring | Shows how confident the system is in its match |
| 💬 Conversational UI | Modern interactive chat experience |
| 🗂️ FAQ Categories | Browse questions by support category |
| 💡 Suggested Questions | Quickly launch common questions |
| 🔎 Smart Matching | Understands variations of FAQ questions |
| 🛡️ Low Confidence Handling | Avoids confidently returning unrelated answers |
| 📋 Copy Response | Copy AI answers directly |
| 🔄 New Conversation | Start a fresh support session |
| 📱 Responsive Design | Designed for desktop and smaller screens |
| ⚡ REST API | Flask backend communicates with React frontend |
| 🎨 SaaS UI | Premium white, blue and glass-inspired interface |

---

# 🧠 How the AI Works

The chatbot follows a simple but effective NLP pipeline.

```text
                    USER QUESTION
                          │
                          ▼
                  Text Preprocessing
                          │
                          ▼
                  TF-IDF Vectorization
                          │
                          ▼
                  Cosine Similarity
                          │
                          ▼
                 Find Best FAQ Match
                          │
                          ▼
                  Confidence Evaluation
                     /            \
                    /              \
                   ▼                ▼
              Good Match       Low Confidence
                   │                │
                   ▼                ▼
              FAQ Answer       Suggested FAQs
Example

User:

I forgot my password

FAQ database:

How do I reset my password?

The wording is different, but the NLP engine identifies the questions as highly related.

The system then returns the appropriate FAQ answer.

🎯 Confidence-Based Responses

Apex AI Support does not blindly answer every question.

The similarity score is evaluated before an answer is presented.

🟢 High Confidence

A strong FAQ match has been found.

The system displays the corresponding answer together with its confidence information.

🟡 Medium Confidence

The system has identified a potentially relevant FAQ but the match is weaker.

🔴 Low Confidence

If the similarity falls below the configured threshold, the chatbot avoids returning an unrelated answer.

Instead, it provides useful alternative questions from the FAQ knowledge base.

Example:

User:
What is the weather today?

                 ↓

          Low confidence

                 ↓

Apex AI Support:

I couldn't find a confident answer.

Suggested questions:
• How do I reset my password?
• How can I contact support?
• Does Apex AI have a free plan?
• How do I contact customer support?

This makes the chatbot more reliable and transparent.

💬 Smart Matching

The chatbot supports natural variations of FAQ questions.

Example 1
User:
I forgot my password

Matches:

How do I reset my password?
Example 2
User:
Do you have a free version?

Matches:

Does Apex AI have a free plan?

The system does not depend entirely on exact keyword matching.

🗂️ FAQ Categories

The current knowledge base contains multiple support categories, including:

🚀 Getting Started
👤 Account
💳 Billing
⚡ Features
🔐 Security
🛠️ Technical Support
🔒 Privacy

Users can select a category from the sidebar to explore relevant questions.

🖥️ Application Screenshots
🏠 Home / Welcome Experience

The landing experience introduces Apex AI Support with a clean SaaS-style interface and quick access to common support questions.

<p align="center"> <img src="screenshots/home.png" alt="Apex AI Support Home" width="95%"> </p>
💬 Successful AI Response

The chatbot processes a user question and displays the most relevant FAQ answer with matching information.

<p align="center"> <img src="screenshots/chat-success.png" alt="Successful Chat Response" width="95%"> </p>
🗂️ FAQ Categories

Users can explore the FAQ knowledge base through organized support categories.

<p align="center"> <img src="screenshots/categories.png" alt="FAQ Categories" width="95%"> </p>
🛡️ Low Confidence Handling

When the NLP engine cannot confidently match a question, the application provides alternative FAQ suggestions instead of returning an unreliable answer.

<p align="center"> <img src="screenshots/low-confidence.png" alt="Low Confidence Response" width="95%"> </p>
🧠 Smart FAQ Matching

Natural-language variations can be matched against the FAQ knowledge base using TF-IDF and Cosine Similarity.

<p align="center"> <img src="screenshots/smart-match.png" alt="Smart FAQ Matching" width="95%"> </p>
🏗️ System Architecture
┌───────────────────────────────────────────────┐
│               React Frontend                 │
│                                               │
│  Chat UI • Categories • Suggestions           │
│  Confidence • Conversation Experience        │
└───────────────────────┬───────────────────────┘
                        │
                        │ REST API
                        ▼
┌───────────────────────────────────────────────┐
│                Flask Backend                  │
│                                               │
│  /api/ask                                     │
│  /api/faqs                                    │
│  /api/categories                              │
│  /api/health                                  │
└───────────────────────┬───────────────────────┘
                        │
                        ▼
┌───────────────────────────────────────────────┐
│                 NLP Engine                   │
│                                               │
│        TF-IDF + Cosine Similarity             │
└───────────────────────┬───────────────────────┘
                        │
                        ▼
┌───────────────────────────────────────────────┐
│                  faq.json                    │
│             FAQ Knowledge Base                │
└───────────────────────────────────────────────┘
🛠️ Technology Stack
Frontend
React
Vite
JavaScript
CSS
Lucide Icons
Backend
Python
Flask
Flask-CORS
NLP
scikit-learn
TF-IDF Vectorization
Cosine Similarity
Data
JSON-based FAQ knowledge base
📁 Project Structure
apex-ai-support/
│
├── backend/
│   ├── app.py
│   ├── faq.json
│   ├── nlp_engine.py
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── ChatMessage.jsx
│   │   │   ├── ChatWindow.jsx
│   │   │   ├── ConfidenceBadge.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── MessageComposer.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── SuggestedQuestions.jsx
│   │   │
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── screenshots/
│   ├── home.png
│   ├── chat-success.png
│   ├── categories.png
│   ├── low-confidence.png
│   └── smart-match.png
│
├── .gitignore
└── README.md
🔌 REST API

The Flask backend exposes the following endpoints.

Health Check
GET /api/health
Get Categories
GET /api/categories
Get FAQs
GET /api/faqs
Get FAQs by Category
GET /api/faqs?category=Account
Ask the AI
POST /api/ask

Example request:

{
  "question": "How do I reset my password?"
}

Example response:

{
  "matched": true,
  "question": "How do I reset my password?",
  "answer": "Go to the login page and select Forgot Password...",
  "category": "Account",
  "score": 1.0
}
🚀 Getting Started
Prerequisites

Make sure you have installed:

Python 3.x
Node.js
npm
Git
1. Clone the Repository
git clone https://github.com/YOUR_USERNAME/apex-ai-support.git
cd apex-ai-support
2. Start the Backend

Open PowerShell:

cd backend

Create a virtual environment:

python -m venv venv

Activate it:

.\venv\Scripts\Activate.ps1

Install dependencies:

pip install -r requirements.txt

Start Flask:

python app.py

The backend will run at:

http://localhost:5000
3. Start the Frontend

Open a second PowerShell window:

cd frontend

Install dependencies:

npm install

Start the development server:

npm run dev

Open the URL displayed by Vite.

Typically:

http://localhost:3000
🧪 Testing

The application was tested using different types of questions.

Exact Match
How do I reset my password?

Expected behavior:

Strong FAQ match
High confidence
Account category
Correct password-reset answer
Natural-Language Variation
I forgot my password

Expected behavior:

Matches:
How do I reset my password?
Another Natural-Language Variation
Do you have a free version?

Expected behavior:

Matches:
Does Apex AI have a free plan?
Out-of-Domain Question
What is the weather today?

Expected behavior:

Low confidence
No unrelated FAQ answer
Alternative FAQ suggestions
🎨 UI/UX Philosophy

Apex AI Support was designed as a real AI SaaS product, not simply a CodeAlpha assignment interface.

The design focuses on:

Clean white surfaces
Professional blue accent color
Strong typography hierarchy
Rounded modern components
Subtle borders and shadows
Interactive micro-interactions
Clear confidence visualization
Accessible chat experience
Responsive layout
Minimal visual clutter

The goal was to create an interface suitable for:

Portfolio → GitHub → LinkedIn → Internship Submission

🧩 Why TF-IDF + Cosine Similarity?

For an FAQ chatbot, a lightweight similarity-based NLP system is often a practical starting point.

TF-IDF

TF-IDF converts text into numerical vectors based on the importance of words within the FAQ collection.

Cosine Similarity

Cosine Similarity compares the vectors and produces a similarity score.

Conceptually:

Question A → Vector
Question B → Vector

        ↓

Cosine Similarity

        ↓

Similarity Score

The FAQ with the strongest relevant score becomes the candidate answer.

🔐 Reliability Principle

Apex AI Support follows an important chatbot principle:

When the system is not confident, it should not pretend to know.

Instead of forcing an answer for every input, the system can fall back to relevant FAQ suggestions.

This reduces the risk of displaying an unrelated answer to the user.

📈 Future Improvements

The current architecture can be extended with:

Sentence Transformers
Semantic embeddings
Vector databases
Multilingual FAQ support
Persistent chat history
Authentication
Admin FAQ management
Database-backed FAQs
Analytics dashboard
Human support escalation
LLM-powered fallback responses
Voice input
Multi-language responses

These improvements could evolve Apex AI Support from a similarity-based FAQ assistant into a more advanced RAG-style customer-support system.

🎓 CodeAlpha Internship

This project was developed as part of:

CodeAlpha Artificial Intelligence Internship

Task 2 — Chatbot for FAQs

The implementation covers the core task requirements:

FAQ collection
NLP preprocessing
Similarity-based question matching
Best FAQ selection
Answer generation from the FAQ dataset
Interactive chatbot UI
👨‍💻 Author
Muhammad Qas

AI / Machine Learning Developer

Interested in:

Artificial Intelligence
Machine Learning
Natural Language Processing
Data Science
Full-Stack Development
AI-powered Applications
⭐ Project Status
┌─────────────────────────────────────┐
│        APEX AI SUPPORT              │
│                                     │
│  NLP Engine              ✅         │
│  TF-IDF                  ✅         │
│  Cosine Similarity       ✅         │
│  FAQ Knowledge Base      ✅         │
│  Flask API               ✅         │
│  React Frontend          ✅         │
│  Category Filtering      ✅         │
│  Confidence Handling     ✅         │
│  Smart Matching          ✅         │
│  Responsive UI           ✅         │
│  GitHub Ready            ✅         │
│                                     │
│        STATUS: COMPLETE 🚀          │
└─────────────────────────────────────┘
⭐ If you like this project

Give the repository a ⭐ on GitHub and feel free to explore the implementation.


### Important final setup

Your repository should look like this **before you push**:

```text
apex-ai-support/
│
├── README.md
│
├── screenshots/
│   ├── home.png
│   ├── chat-success.png
│   ├── categories.png
│   ├── low-confidence.png
│   └── smart-match.png
│
├── backend/
│
└── frontend/
