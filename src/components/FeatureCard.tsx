import Link from 'next/link';
import { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';

interface FeatureCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  href: string;
  color: string;
  number: number;
}

export default function FeatureCard({
  title,
  description,
  icon,
  href,
  color,
  number,
}: FeatureCardProps) {
  return (
    <Link href={href} className="group block h-full">
      <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700 hover:border-blue-500/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/10 h-full flex flex-col">
        <div className={`${color} w-16 h-16 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
          {icon}
        </div>
        
        <h3 className="text-white font-semibold text-lg mb-2">
          {number}. {title}
        </h3>
        
        <p className="text-gray-400 text-sm mb-4 flex-grow">
          {description}
        </p>
        
        <div className="flex items-center gap-2 text-blue-400 text-sm font-medium group-hover:gap-3 transition-all">
          도구 사용하기
          <ArrowRight className="w-4 h-4" />
        </div>
      </div>
    </Link>
  );
}

