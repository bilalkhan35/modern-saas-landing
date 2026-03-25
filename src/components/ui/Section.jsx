import React from 'react';
import { cn } from '../../lib/utils';

export function Section({ className, id, children, ...props }) {
  return (
    <section id={id} className={cn("py-20 md:py-32 relative overflow-hidden", className)} {...props}>
      {children}
    </section>
  );
}
