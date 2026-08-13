import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, AlertTriangle, HelpCircle, Activity } from 'lucide-react';

export default function ConfidenceBadge({ score, confidenceLevel, category }) {
  const percentage = Math.round((score || 0) * 100);

  let badgeConfig = {
    bg: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
    barBg: 'bg-emerald-500',
    icon: ShieldCheck,
    label: 'High Match',
  };

  if (confidenceLevel === 'MEDIUM' || (percentage >= 25 && percentage < 45)) {
    badgeConfig = {
      bg: 'bg-amber-50 text-amber-700 border-amber-200/80',
      barBg: 'bg-amber-500',
      icon: AlertTriangle,
      label: 'Moderate Match',
    };
  } else if (confidenceLevel === 'LOW' || percentage < 25) {
    badgeConfig = {
      bg: 'bg-rose-50 text-rose-700 border-rose-200/80',
      barBg: 'bg-rose-500',
      icon: HelpCircle,
      label: 'Low Match',
    };
  }

  const IconComponent = badgeConfig.icon;

  return (
    <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
      {/* Left side: Category & Confidence level badge */}
      <div className="flex items-center gap-2">
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-semibold tracking-wide ${badgeConfig.bg}`}>
          <IconComponent className="w-3.5 h-3.5" />
          {badgeConfig.label}
        </span>

        {category && (
          <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 font-medium text-[11px] border border-slate-200/60">
            {category}
          </span>
        )}

        <span className="inline-flex items-center gap-1 text-[11px] text-slate-400 font-medium">
          <Activity className="w-3 h-3 text-blue-500" />
          TF-IDF + Cosine
        </span>
      </div>

      {/* Right side: Animated progress bar */}
      <div className="flex items-center gap-2 min-w-[140px]">
        <span className="text-[11px] font-mono font-medium text-slate-500">
          Confidence: <strong className="text-slate-800">{percentage}%</strong>
        </span>
        <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200/40">
          <motion.div
            className={`h-full ${badgeConfig.barBg}`}
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          />
        </div>
      </div>
    </div>
  );
}
