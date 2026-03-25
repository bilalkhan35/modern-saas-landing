import React from 'react';
import { Sparkles } from 'lucide-react';
import { GradientText } from './GradientText';

export function Logo({ className }) {
  return (
    <div className={`flex items-center gap-2 font-bold text-xl tracking-tight ${className}`}>
      <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-600/20 text-indigo-400">
        <Sparkles className="w-5 h-5" />
      </div>
      <span>
        Neo<GradientText>SaaS</GradientText>
      </span>
    </div>
  );
}
