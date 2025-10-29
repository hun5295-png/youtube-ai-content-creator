import Header from '@/components/Header';
import FeatureCard from '@/components/FeatureCard';
import { TrendingUp, Lightbulb, FileText, BarChart3 } from 'lucide-react';

export default function Home() {
  const features = [
    {
      id: 1,
      title: '블로그/뉴스 분석기',
      description: '실시간 뉴스를 분석해 인기있는 키워드를 찾고 트렌드를 파악합니다. AI가 자동으로 관련 주제를 추천해드립니다.',
      icon: <TrendingUp className="text-white" size={32} />,
      color: 'bg-gradient-to-br from-orange-500 to-red-600',
      href: '/news-analyzer',
      number: 1,
    },
    {
      id: 2,
      title: '숏폼 주제 찾기',
      description: '사용자 맞춤 추천으로 숏폼 아이디어를 제공합니다. AI가 트렌드와 경쟁도를 분석해 최적의 주제를 찾아드립니다.',
      icon: <Lightbulb className="text-white" size={32} />,
      color: 'bg-gradient-to-br from-green-500 to-emerald-600',
      href: '/topic-finder',
      number: 2,
    },
    {
      id: 3,
      title: '숏스 대본 생성기',
      description: '10초, 30초, 60초 길이의 대본을 자동 생성합니다. 매력적인 훅과 강력한 CTA까지 완벽하게 작성됩니다.',
      icon: <FileText className="text-white" size={32} />,
      color: 'bg-gradient-to-br from-blue-500 to-cyan-600',
      href: '/script-generator',
      number: 3,
    },
    {
      id: 4,
      title: '채널 분석',
      description: '유튜브 채널의 데이터와 성장 전략을 분석합니다. AI가 인사이트와 개선 방안을 제시해드립니다.',
      icon: <BarChart3 className="text-white" size={32} />,
      color: 'bg-gradient-to-br from-pink-500 to-rose-600',
      href: '/channel-analyzer',
      number: 4,
    },
  ];

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900">
        <div className="container mx-auto px-4 py-16">
          {/* Hero Section */}
          <div className="text-center mb-16 max-w-4xl mx-auto">
            <div className="inline-block mb-4">
              <span className="bg-blue-500/10 text-blue-400 text-sm font-semibold px-4 py-2 rounded-full border border-blue-500/20">
                ✨ AI 기반 자동화 도구
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              AI 콘텐츠 제작 도구
            </h1>
            <p className="text-gray-300 text-lg md:text-xl mb-4">
              인공지능 기반의 강력한 도구들로 손쉽게 더 빠른 효과적으로
            </p>
            <p className="text-gray-400 text-base">
              뉴스 분석부터 대본 생성까지, 유튜브 콘텐츠 제작의 모든 과정을 자동화하세요
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-16">
            {features.map((feature) => (
              <FeatureCard key={feature.id} {...feature} />
            ))}
          </div>

          {/* Stats Section */}
          <div className="bg-gray-800/50 backdrop-blur rounded-2xl p-8 border border-gray-700 max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-blue-400 mb-2">AI 기반</div>
                <div className="text-gray-400">최신 AI 기술 적용</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-green-400 mb-2">자동화</div>
                <div className="text-gray-400">반복 작업 자동 처리</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-purple-400 mb-2">효율성</div>
                <div className="text-gray-400">제작 시간 90% 단축</div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <p className="text-gray-400 text-sm">
              💡 각 도구를 클릭하여 지금 바로 시작하세요
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
