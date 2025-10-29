import Link from 'next/link';
import { Home } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-800 bg-gray-900/95 backdrop-blur">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 w-10 h-10 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
              <span className="text-white font-bold text-xl">AI</span>
            </div>
            <div>
              <h1 className="text-white font-bold text-lg">AI 콘텐츠 제작 도구</h1>
              <p className="text-gray-400 text-xs">YouTube Content Creator</p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-gray-300 hover:text-white transition-colors flex items-center gap-2">
              <Home className="w-4 h-4" />
              홈
            </Link>
            <Link href="/news-analyzer" className="text-gray-300 hover:text-white transition-colors">
              뉴스 분석
            </Link>
            <Link href="/topic-finder" className="text-gray-300 hover:text-white transition-colors">
              주제 찾기
            </Link>
            <Link href="/script-generator" className="text-gray-300 hover:text-white transition-colors">
              대본 생성
            </Link>
            <Link href="/channel-analyzer" className="text-gray-300 hover:text-white transition-colors">
              채널 분석
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

