import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Cpu } from 'lucide-react';
import ChatMessage from './ChatMessage';

export default function ChatWindow({ messages, isLoading, onSelectQuestion }) {
  const bottomRef = useRef(null);

  // Auto-scroll to latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  return (
    <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 space-y-4 max-w-4xl mx-auto w-full">
      {messages.map((msg, idx) => (
        <ChatMessage
          key={msg.id || idx}
          message={msg}
          onSelectQuestion={onSelectQuestion}
        />
      ))}

      {/* Processing / Thinking Typing Indicator */}
      {isLoading && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 my-4"
        >
          <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-md shadow-blue-500/20 flex-shrink-0">
            <Sparkles className="w-4 h-4 animate-spin-slow" />
          </div>

          <div className="glass-card px-4 py-3 rounded-2xl rounded-tl-xs border border-slate-200/80 flex items-center gap-3">
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-blue-600 typing-dot" />
              <span className="w-2 h-2 rounded-full bg-blue-500 typing-dot" />
              <span className="w-2 h-2 rounded-full bg-indigo-500 typing-dot" />
            </div>
            <span className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-blue-600" />
              Apex AI is vectorizing & matching FAQ...
            </span>
          </div>
        </motion.div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}
