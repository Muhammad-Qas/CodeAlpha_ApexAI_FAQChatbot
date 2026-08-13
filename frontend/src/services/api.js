const API_BASE = '/api';

export async function askQuestion(question) {
  try {
    const response = await fetch(`${API_BASE}/ask`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ question }),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error asking Apex AI:', error);
    // Graceful fallback response object matching backend spec
    return {
      matched: false,
      score: 0.0,
      confidence_percentage: 0.0,
      confidence_level: 'LOW',
      question: null,
      answer: null,
      category: null,
      suggestions: [
        { question: "What is Apex AI?", category: "Getting Started" },
        { question: "How do I reset my password?", category: "Account" },
        { question: "Does Apex AI have a free plan?", category: "Billing" }
      ],
      error: error.message
    };
  }
}

export async function fetchCategories() {
  try {
    const response = await fetch(`${API_BASE}/categories`);
    if (!response.ok) throw new Error('Failed to fetch categories');
    const data = await response.json();
    return data.categories;
  } catch (error) {
    console.error('Error fetching categories:', error);
    return [
      { name: 'Getting Started', count: 4 },
      { name: 'Account', count: 5 },
      { name: 'Billing', count: 7 },
      { name: 'Features', count: 5 },
      { name: 'Security', count: 4 },
      { name: 'Technical Support', count: 5 },
      { name: 'Privacy', count: 3 }
    ];
  }
}

export async function fetchFaqs(category) {
  try {
    const url = category && category !== 'All Categories'
      ? `${API_BASE}/faqs?category=${encodeURIComponent(category)}`
      : `${API_BASE}/faqs`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch FAQs');
    const data = await response.json();
    return data.faqs;
  } catch (error) {
    console.error('Error fetching FAQs:', error);
    return [];
  }
}

export async function fetchHealthStatus() {
  try {
    const response = await fetch(`${API_BASE}/health`);
    if (!response.ok) throw new Error('Health check failed');
    return await response.json();
  } catch (error) {
    return {
      status: 'offline',
      system: 'Apex AI Engine',
      algorithm: 'TF-IDF + Cosine Similarity'
    };
  }
}
