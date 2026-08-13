import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Plus, 
  Sparkles, 
  Layers, 
  MessageSquare, 
  HelpCircle, 
  User, 
  ChevronRight, 
  X,
  CreditCard,
  ShieldAlert,
  Wrench,
  Lock,
  Compass,
  Loader2
} from 'lucide-react';
import { fetchFaqs } from '../services/api';

const CATEGORY_ICONS = {
  'Getting Started': Compass,
  'Account': User,
  'Billing': CreditCard,
  'Features': Sparkles,
  'Security': ShieldAlert,
  'Technical Support': Wrench,
  'Privacy': Lock,
};

const DEFAULT_QUESTIONS = [
  "How do I reset my password?",
  "Does Apex AI have a free plan?",
  "How can I protect my account?",
  "Why is the dashboard running slowly?",
  "What features does Apex AI provide?",
  "What is Apex AI?"
];

export default function Sidebar({
  isOpen,
  onClose,
  activeCategory,
  onSelectCategory,
  onSelectQuestion,
  onNewConversation,
  conversations = [],
  activeConversationId,
  onSelectConversation
}) {
  const [suggestedQuestions, setSuggestedQuestions] = useState(DEFAULT_QUESTIONS);
  const [loadingFaqs, setLoadingFaqs] = useState(false);

  useEffect(() => {
    let isMounted = true;
    setLoadingFaqs(true);

    const categoryParam = activeCategory === 'All Categories' ? '' : activeCategory;

    fetchFaqs(categoryParam)
      .then((faqs) => {
        if (!isMounted) return;
        if (faqs && faqs.length > 0) {
          const qList = faqs.map((f) => f.question);
          if (activeCategory === 'All Categories') {
            setSuggestedQuestions(qList.slice(0, 6));
          } else {
            setSuggestedQuestions(qList);
          }
        } else {
          setSuggestedQuestions(DEFAULT_QUESTIONS);
        }
      })
      .catch((err) => {
        console.error('Failed to load category FAQs:', err);
        if (isMounted) setSuggestedQuestions(DEFAULT_QUESTIONS);
      })
      .finally(() => {
        if (isMounted) setLoadingFaqs(false);
      });

    return () => {
      isMounted = false;
    };
  }, [activeCategory]);

  const categories = [
    { name: 'All Categories', count: 33 },
    { name: 'Getting Started', count: 4 },
    { name: 'Account', count: 5 },
    { name: 'Billing', count: 7 },
    { name: 'Features', count: 5 },
    { name: 'Security', count: 4 },
    { name: 'Technical Support', count: 5 },
    { name: 'Privacy', count: 3 },
  ];

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-30 lg:hidden transition-opacity"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed lg:static top-0 left-0 bottom-0 z-40 w-72 bg-white border-r border-slate-200/80 flex flex-col justify-between transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Top Header */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 via-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-900 text-base tracking-tight">
                  Apex AI
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              </div>
              <p className="text-xs text-slate-500 font-medium">
                Intelligent Support
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {/* New Chat Button */}
          <button
            onClick={() => {
              onNewConversation();
              if (isOpen) onClose();
            }}
            className="w-full py-2.5 px-4 bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-white rounded-xl font-medium text-xs flex items-center justify-center gap-2 shadow-sm transition-all hover:shadow-md"
          >
            <Plus className="w-4 h-4" />
            <span>New Conversation</span>
          </button>

          {/* Quick FAQ Categories */}
          <div>
            <div className="flex items-center justify-between mb-2.5 px-1">
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" />
                FAQ Categories
              </h3>
            </div>
            <div className="space-y-1">
              {categories.map((cat) => {
                const Icon = CATEGORY_ICONS[cat.name] || Layers;
                const isActive = activeCategory === cat.name;

                return (
                  <button
                    key={cat.name}
                    onClick={() => {
                      onSelectCategory(cat.name);
                      if (isOpen) onClose();
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-blue-50 text-blue-700 font-semibold border border-blue-200/60 shadow-xs'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                      <span className="truncate">{cat.name}</span>
                    </div>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono ${
                      isActive ? 'bg-blue-200/60 text-blue-800' : 'bg-slate-100 text-slate-400'
                    }`}>
                      {cat.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Featured Quick Questions */}
          <div>
            <div className="flex items-center justify-between mb-2.5 px-1">
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5" />
                Suggested Questions
              </h3>
              {loadingFaqs && (
                <Loader2 className="w-3 h-3 text-blue-500 animate-spin" />
              )}
            </div>

            <div className="space-y-1.5">
              {suggestedQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    onSelectQuestion(q);
                    if (isOpen) onClose();
                  }}
                  className="w-full text-left p-2.5 rounded-lg bg-slate-50 hover:bg-blue-50/70 border border-slate-200/60 hover:border-blue-200/80 text-xs text-slate-700 hover:text-blue-700 transition-all flex items-center justify-between group"
                >
                  <span className="line-clamp-2 pr-2">{q}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 flex-shrink-0 transition-transform group-hover:translate-x-0.5" />
                </button>
              ))}
            </div>
          </div>

          {/* Conversation History */}
          {conversations.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2.5 px-1 flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5" />
                Recent History
              </h3>
              <div className="space-y-1">
                {conversations.map((conv) => (
                  <button
                    key={conv.id}
                    onClick={() => {
                      onSelectConversation(conv.id);
                      if (isOpen) onClose();
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors flex items-center gap-2 truncate ${
                      activeConversationId === conv.id
                        ? 'bg-slate-100 text-slate-900 font-semibold'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                    <span className="truncate">{conv.title || 'Support Session'}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Profile Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-slate-800 to-slate-700 text-white flex items-center justify-center text-xs font-bold shadow-xs">
              S
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-slate-800 truncate">
                Internship Developer
              </p>
              <p className="text-[11px] text-slate-400 truncate">
                CodeAlpha AI Task 2
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
