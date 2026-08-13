import React from 'react';
import { HelpCircle, ChevronRight, Sparkles } from 'lucide-react';

export default function SuggestedQuestions({ suggestions = [], onSelectQuestion, title = "Suggested Questions" }) {
  if (!suggestions || suggestions.length === 0) return null;

  return (
    <div className="mt-4 p-4 rounded-2xl bg-slate-50/90 border border-slate-200/80 shadow-xs">
      <div className="flex items-center gap-2 mb-3">
        <Sparkles className="w-4 h-4 text-blue-600" />
        <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wide">
          {title}
        </h4>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {suggestions.map((item, idx) => {
          const qText = typeof item === 'string' ? item : item.question;
          const score = typeof item === 'object' && item.score ? Math.round(item.score * 100) : null;
          
          return (
            <button
              key={idx}
              onClick={() => onSelectQuestion(qText)}
              className="w-full text-left p-3 rounded-xl bg-white hover:bg-blue-50/80 border border-slate-200/70 hover:border-blue-300 text-xs font-medium text-slate-700 hover:text-blue-700 transition-all flex items-center justify-between group shadow-2xs hover:shadow-xs"
            >
              <div className="flex items-center gap-2 min-w-0 pr-2">
                <HelpCircle className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" />
                <span className="truncate">{qText}</span>
              </div>

              <div className="flex items-center gap-1 flex-shrink-0">
                {score !== null && (
                  <span className="text-[10px] font-mono text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">
                    {score}% match
                  </span>
                )}
                <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 transform group-hover:translate-x-0.5 transition-all" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
