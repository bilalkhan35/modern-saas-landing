import React from 'react';
import { cn } from '../../lib/utils';

export function GradientText({ className, children, ...props }) {
  return (
    <span className={cn("bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent", className)} {...props}>
      {children}
    </span>
  );
}
