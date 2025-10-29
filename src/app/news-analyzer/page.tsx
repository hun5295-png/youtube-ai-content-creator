'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Card from '@/components/ui/Card';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { TrendingUp, Target, Hash, Lightbulb, ArrowRight } from 'lucide-react';
import type { NewsAnalysis } from '@/types';

export default function NewsAnalyzer() {
  const [keywords, setKeywords] = useState('');
  const [category, setCategory] = useState('전체');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<NewsAnalysis | null>(null);

  const categories = ['전체', '기술/IT', '경제/금융', '라이프스타일', '엔터테인먼트', '교육', '건강', '스포츠', '여행'];

  const analyzeNews = async () => {
    if (!keywords.trim()) {
      alert('키워드를 입력해주세요.');
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch('/api/news', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ keywords: keywords.trim(), category: category === '전체' ? '' : category }),
      });

      const data = await response.json();
      if (data.success) {
        setResult(data.data);
      } else {
        alert(data.error || '분석 중 오류가 발생했습니다.');
      }
    } catch (error) {
      console.error('분석 오류:', error);
      alert('서버 연결에 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-orange-900/20 to-gray-900 p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <div className="bg-gradient-to-br from-orange-500 to-red-600 w-16 h-16 rounded-xl flex items-center justify-center">
              <TrendingUp className="text-white" size={32} />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-white">블로그/뉴스 분석기</h1>
              <p className="text-gray-300 mt-1">AI가 실시간 트렌드와 인기 키워드를 자동으로 분석합니다</p>
            </div>
          </div>

          <Card className="mb-8">
            <div className="space-y-6">
              <Input
                label="분석할 키워드"
                placeholder="예: 인공지능, 블록체인, 메타버스"
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && !loading && analyzeNews()}
                helperText="쉼표로 구분하여 여러 키워드를 입력할 수 있습니다"
              />

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">카테고리 선택</label>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setCategory(cat)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        category === cat ? 'bg-orange-500 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <Button onClick={analyzeNews} isLoading={loading} disabled={!keywords.trim() || loading} className="w-full" size="lg">
                {loading ? '분석 중...' : '트렌드 분석 시작'}
              </Button>
            </div>
          </Card>

          {loading && (
            <Card className="text-center py-12">
              <LoadingSpinner size="lg" message="AI가 데이터를 분석하고 있습니다..." />
            </Card>
          )}

          {result && !loading && (
            <div className="space-y-6">
              <Card>
                <div className="flex items-center gap-3 mb-6">
                  <TrendingUp className="text-orange-400 w-6 h-6" />
                  <h2 className="text-2xl font-bold text-white">트렌드 분석</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {result.trends?.map((trend, idx) => (
                    <div key={idx} className="bg-gray-700/50 rounded-lg p-4 border border-gray-600">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-white font-semibold">{trend.keyword}</h3>
                        <span className={`text-sm px-2 py-1 rounded ${
                          trend.growth === '증가' ? 'bg-green-500/20 text-green-400' :
                          trend.growth === '감소' ? 'bg-red-500/20 text-red-400' : 'bg-gray-500/20 text-gray-400'
                        }`}>{trend.growth}</span>
                      </div>
                      <div className="mb-3">
                        <div className="flex items-center justify-between text-sm text-gray-400 mb-1">
                          <span>인기도</span><span>{trend.score}/100</span>
                        </div>
                        <div className="w-full bg-gray-600 rounded-full h-2">
                          <div className="bg-orange-500 h-2 rounded-full transition-all" style={{ width: `${trend.score}%` }} />
                        </div>
                      </div>
                      <p className="text-gray-300 text-sm">{trend.description}</p>
                    </div>
                  ))}
                </div>
              </Card>

              <Card>
                <div className="flex items-center gap-3 mb-6">
                  <Target className="text-green-400 w-6 h-6" />
                  <h2 className="text-2xl font-bold text-white">추천 주제</h2>
                </div>
                <div className="space-y-4">
                  {result.topics?.map((topic, idx) => (
                    <div key={idx} className="bg-gray-700/50 rounded-lg p-5 border border-gray-600">
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="text-white font-semibold text-lg flex-1">{topic.title}</h3>
                        <div className="flex gap-2">
                          <span className="text-xs px-2 py-1 rounded bg-blue-500/20 text-blue-400">{topic.potential}</span>
                          <span className="text-xs px-2 py-1 rounded bg-purple-500/20 text-purple-400">경쟁도: {topic.competition}</span>
                        </div>
                      </div>
                      <p className="text-gray-300 text-sm">{topic.description}</p>
                    </div>
                  ))}
                </div>
              </Card>

              <Card>
                <div className="flex items-center gap-3 mb-6">
                  <Hash className="text-blue-400 w-6 h-6" />
                  <h2 className="text-2xl font-bold text-white">추출된 키워드</h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {result.keywords?.map((keyword, idx) => (
                    <span key={idx} className="px-3 py-1.5 bg-blue-500/20 text-blue-300 rounded-lg text-sm border border-blue-500/30">
                      #{keyword}
                    </span>
                  ))}
                </div>
              </Card>

              {result.strategy && (
                <Card>
                  <div className="flex items-center gap-3 mb-6">
                    <Lightbulb className="text-yellow-400 w-6 h-6" />
                    <h2 className="text-2xl font-bold text-white">콘텐츠 전략</h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-gray-700/50 rounded-lg p-4">
                      <h4 className="text-gray-400 text-sm mb-2">접근 방법</h4>
                      <p className="text-white">{result.strategy.approach}</p>
                    </div>
                    <div className="bg-gray-700/50 rounded-lg p-4">
                      <h4 className="text-gray-400 text-sm mb-2">타겟 시청자</h4>
                      <p className="text-white">{result.strategy.audience}</p>
                    </div>
                    <div className="bg-gray-700/50 rounded-lg p-4">
                      <h4 className="text-gray-400 text-sm mb-2">콘텐츠 포맷</h4>
                      <p className="text-white">{result.strategy.format}</p>
                    </div>
                  </div>
                </Card>
              )}

              {result.recommendations?.length > 0 && (
                <Card>
                  <h2 className="text-2xl font-bold text-white mb-6">실행 가능한 조언</h2>
                  <div className="space-y-3">
                    {result.recommendations.map((rec, idx) => (
                      <div key={idx} className="flex items-start gap-3 bg-gray-700/30 rounded-lg p-4">
                        <ArrowRight className="text-orange-400 w-5 h-5 flex-shrink-0 mt-0.5" />
                        <p className="text-gray-300">{rec}</p>
                      </div>
                    ))}
                  </div>
                </Card>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

