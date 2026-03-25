import React from 'react';
import { cn } from '../../lib/utils';

export function Container({ className, children, ...props }) {
  return (
    <div className={cn("container mx-auto px-6 md:px-12 max-w-7xl", className)} {...props}>
      {children}
    </div>
  );
}
