import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, User, Copy, Check, ThumbsUp, ThumbsDown, AlertCircle } from 'lucide-react';
import ConfidenceBadge from './ConfidenceBadge';
import SuggestedQuestions from './SuggestedQuestions';

export default function ChatMessage({ message, onSelectQuestion }) {
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const isUser = message.sender === 'user';

  const handleCopy = () => {
    if (message.content) {
      navigator.clipboard.writeText(message.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className={`flex gap-3 sm:gap-4 my-4 ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      {/* AI Avatar */}
      {!isUser && (
        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-md shadow-blue-500/20 flex-shrink-0 mt-0.5">
          <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
        </div>
      )}

      {/* Message Body Container */}
      <div className={`max-w-xl sm:max-w-2xl text-xs sm:text-sm ${isUser ? 'order-1' : 'order-2'}`}>
        
        {/* Sender Name & Timestamp */}
        <div className={`flex items-center gap-2 mb-1 text-[11px] font-medium text-slate-400 ${isUser ? 'justify-end' : 'justify-start'}`}>
          <span>{isUser ? 'You' : 'Apex AI Assistant'}</span>
          <span>•</span>
          <span>{message.timestamp || 'Just now'}</span>
        </div>

        {/* Message Bubble Surface */}
        {isUser ? (
          /* USER BUBBLE */
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-3 rounded-2xl rounded-tr-xs shadow-md shadow-blue-500/15 font-medium leading-relaxed">
            {message.content}
          </div>
        ) : (
          /* AI RESPONSE BUBBLE */
          <div className="glass-card p-4 sm:p-5 rounded-2xl rounded-tl-xs border border-slate-200/80 shadow-xs space-y-3 text-slate-800">
            
            {/* MATCHED vs LOW CONFIDENCE FALLBACK */}
            {message.matched !== false ? (
              /* HIGH / MEDIUM MATCH RESPONSE */
              <div>
                <p className="leading-relaxed text-slate-800 font-normal whitespace-pre-line">
                  {message.content}
                </p>

                {/* Compact Product Metadata & Confidence Gauge */}
                <ConfidenceBadge
                  score={message.score}
                  confidenceLevel={message.confidence_level}
                  category={message.category}
                />
              </div>
            ) : (
              /* LOW CONFIDENCE FALLBACK EXPERIENCE */
              <div className="space-y-3">
                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-amber-50/70 border border-amber-200/60 text-amber-900">
                  <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-semibold text-amber-900">
                      Sorry, I couldn't find a confident FAQ match.
                    </p>
                    <p className="text-amber-700 mt-0.5">
                      Our NLP engine scored this query below the confidence threshold ({Math.round((message.score || 0) * 100)}%).
                    </p>
                  </div>
                </div>

                <p className="text-xs font-semibold text-slate-700">
                  Maybe one of these related questions can help:
                </p>

                {/* Alternative Suggested Questions */}
                <SuggestedQuestions
                  suggestions={message.suggestions || []}
                  onSelectQuestion={onSelectQuestion}
                  title="Suggested Alternatives"
                />
              </div>
            )}

            {/* AI Response Toolbar */}
            <div className="flex items-center justify-between pt-2 border-t border-slate-100/80 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1 hover:text-slate-700 transition-colors p-1 rounded hover:bg-slate-100"
                  title="Copy answer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-600 font-medium">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-1">
                <span className="text-[10px] text-slate-400 mr-1">Was this helpful?</span>
                <button
                  onClick={() => setFeedback('up')}
                  className={`p-1 rounded hover:bg-slate-100 transition-colors ${
                    feedback === 'up' ? 'text-emerald-600 bg-emerald-50' : 'hover:text-slate-600'
                  }`}
                  title="Helpful"
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setFeedback('down')}
                  className={`p-1 rounded hover:bg-slate-100 transition-colors ${
                    feedback === 'down' ? 'text-rose-600 bg-rose-50' : 'hover:text-slate-600'
                  }`}
                  title="Not helpful"
                >
                  <ThumbsDown className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>
        )}
      </div>

      {/* User Avatar */}
      {isUser && (
        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold text-xs shadow-xs flex-shrink-0 mt-0.5">
          <User className="w-4 h-4" />
        </div>
      )}
    </motion.div>
  );
}
