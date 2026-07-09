import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'success';
  size?: 'sm' | 'md' | 'lg';
  icon?: ReactNode;
  iconRight?: ReactNode;
}

const variants: Record<string, string> = {
  primary:
    'bg-ocean-900 text-white hover:bg-ocean-800 shadow-soft hover:shadow-soft-lg active:scale-[0.98]',
  secondary:
    'bg-white text-ocean-900 border border-mist-100 hover:border-ocean-600 hover:text-ocean-700 shadow-soft active:scale-[0.98]',
  ghost: 'bg-transparent text-ink-700 hover:bg-mist-100',
  success: 'bg-kelp-500 text-white hover:brightness-105 shadow-soft active:scale-[0.98]',
};

const sizes: Record<string, string> = {
  sm: 'text-sm px-3.5 py-2 gap-1.5',
  md: 'text-sm px-5 py-2.5 gap-2',
  lg: 'text-base px-7 py-3.5 gap-2.5',
};

export function Button({ variant = 'primary', size = 'md', icon, iconRight, className = '', children, ...rest }: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none cursor-pointer ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {icon}
      {children}
      {iconRight}
    </button>
  );
}
