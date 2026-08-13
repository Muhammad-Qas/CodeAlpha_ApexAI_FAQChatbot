import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Sparkles, Command } from 'lucide-react';

export default function MessageComposer({ onSendMessage, isLoading, disabled }) {
  const [input, setInput] = useState('');
  const textareaRef = useRef(null);

  // Auto-focus input on mount
  useEffect(() => {
    textareaRef.current?.focus();
  }, []);

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (!input.trim() || isLoading || disabled) return;
    onSendMessage(input.trim());
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="sticky bottom-0 z-10 p-4 sm:p-6 bg-gradient-to-t from-slate-50 via-slate-50/90 to-transparent">
      <div className="max-w-4xl mx-auto">
        <form
          onSubmit={handleSubmit}
          className="glass-panel p-2 sm:p-2.5 rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-xl shadow-slate-900/5 focus-within:ring-2 focus-within:ring-blue-500/30 focus-within:border-blue-400 transition-all flex items-center gap-2"
        >
          {/* AI Icon Pill */}
          <div className="pl-2 hidden sm:flex items-center text-slate-400">
            <Sparkles className="w-5 h-5 text-blue-500" />
          </div>

          {/* Text Input */}
          <input
            ref={textareaRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isLoading || disabled}
            placeholder="Ask Apex AI anything..."
            className="flex-1 bg-transparent border-0 px-3 py-2 text-xs sm:text-sm font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-0 disabled:opacity-60"
          />

          {/* Keyboard Hint Pill */}
          <div className="hidden md:flex items-center gap-1 px-2 py-1 rounded-md bg-slate-100 text-[10px] font-mono text-slate-400">
            <Command className="w-3 h-3" />
            <span>Enter</span>
          </div>

          {/* Send Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            disabled={!input.trim() || isLoading || disabled}
            className={`p-2.5 sm:px-4 sm:py-2.5 rounded-xl sm:rounded-2xl text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-all shadow-md ${
              input.trim() && !isLoading
                ? 'bg-blue-600 hover:bg-blue-700 shadow-blue-500/25 cursor-pointer'
                : 'bg-slate-300 text-slate-500 shadow-none cursor-not-allowed'
            }`}
          >
            <span className="hidden sm:inline">Send</span>
            <Send className="w-4 h-4" />
          </motion.button>
        </form>

        {/* Supporting Disclaimer Footer */}
        <div className="mt-2 text-center text-[11px] text-slate-400 font-medium">
          Apex AI Support Assistant • Powered by TF-IDF & Cosine Similarity NLP Engine
        </div>
      </div>
    </div>
  );
}
