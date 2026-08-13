import React from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  KeyRound, 
  CreditCard, 
  ShieldCheck, 
  Zap, 
  HelpCircle, 
  ArrowRight,
  Search,
  CheckCircle2
} from 'lucide-react';

export default function EmptyState({ onSelectQuestion, activeCategory }) {
  const featuredQuestions = [
    {
      category: "Account",
      icon: KeyRound,
      color: "from-blue-500 to-indigo-600",
      question: "How do I reset my password?",
      description: "Step-by-step account password recovery instructions."
    },
    {
      category: "Billing",
      icon: CreditCard,
      color: "from-cyan-500 to-blue-600",
      question: "Does Apex AI have a free plan?",
      description: "Explore our free Starter plan features & billing terms."
    },
    {
      category: "Security",
      icon: ShieldCheck,
      color: "from-emerald-500 to-teal-600",
      question: "How can I protect my Apex AI account?",
      description: "Best practices for multi-factor security and privacy."
    },
    {
      category: "Features",
      icon: Zap,
      color: "from-purple-500 to-indigo-600",
      question: "What features does Apex AI provide?",
      description: "AI-assisted productivity, automation & team tools."
    }
  ];

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 text-center max-w-4xl mx-auto min-h-[calc(100vh-8rem)]">
      {/* Glowing AI Orb Logo */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative mb-6"
      >
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-blue-600 via-indigo-500 to-cyan-400 flex items-center justify-center text-white shadow-xl shadow-blue-500/25 ai-orb-glow">
          <Sparkles className="w-10 h-10" />
        </div>
      </motion.div>

      {/* Hero Welcome Text */}
      <motion.div
        initial={{ y: 15, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="space-y-2 mb-8"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/60 text-blue-700 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Intelligent FAQ Support Assistant</span>
        </div>
        
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Welcome to Apex AI
        </h2>
        
        <p className="text-base sm:text-lg font-medium text-slate-600">
          How can I help you today?
        </p>

        <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
          Ask any question regarding account settings, subscription billing, system features, security, or technical support.
        </p>
      </motion.div>

      {/* Suggested Questions Grid */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4 text-left"
      >
        {featuredQuestions.map((item, idx) => {
          const Icon = item.icon;
          return (
            <button
              key={idx}
              onClick={() => onSelectQuestion(item.question)}
              className="glass-card glass-card-hover p-4 rounded-2xl flex flex-col justify-between group cursor-pointer border border-slate-200/80 text-left transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-9 h-9 rounded-xl bg-gradient-to-tr ${item.color} text-white flex items-center justify-center shadow-xs`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-semibold text-slate-400 group-hover:text-blue-600 transition-colors">
                    {item.category}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1 mb-1">
                  {item.question}
                </h3>
                
                <p className="text-xs text-slate-500 line-clamp-2">
                  {item.description}
                </p>
              </div>

              <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                <span>Ask question</span>
                <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          );
        })}
      </motion.div>

      {/* Footer Feature Badges */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mt-8 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-400 font-medium"
      >
        <span className="flex items-center gap-1">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
          Word & Char TF-IDF Vectorization
        </span>
        <span className="flex items-center gap-1">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
          Cosine Similarity Matching
        </span>
        <span className="flex items-center gap-1">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
          Confidence Score Analytics
        </span>
      </motion.div>
    </div>
  );
}
