import type { HTMLAttributes } from 'react';

export function Card({ className = '', children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`bg-white rounded-2xl border border-mist-100 shadow-soft ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
