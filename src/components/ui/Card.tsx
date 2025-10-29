import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className, hover = true }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl p-6 bg-gray-800 border border-gray-700 transition-all',
        hover && 'hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/10',
        className
      )}
    >
      {children}
    </div>
  );
}

