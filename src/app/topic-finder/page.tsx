'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Card from '@/components/ui/Card';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { Lightbulb, TrendingUp, Target, Zap } from 'lucide-react';
import type { TopicsResponse } from '@/types';

export default function TopicFinder() {
  const [niche, setNiche] = useState('');
  const [targetAudience, setTargetAudience] = useState('');
  const [contentStyle, setContentStyle] = useState('');
  const [count, setCount] = useState(5);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<TopicsResponse | null>(null);

  const findTopics = async () => {
    if (!niche.trim()) {
      alert('주제 분야를 입력해주세요.');
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch('/api/topics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ niche: niche.trim(), targetAudience, contentStyle, count }),
      });

      const data = await response.json();
      if (data.success) {
        setResult(data.data);
      } else {
        alert(data.error || '분석 중 오류가 발생했습니다.');
      }
    } catch (error) {
      console.error('주제 찾기 오류:', error);
      alert('서버 연결에 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-green-900/20 to-gray-900 p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <div className="bg-gradient-to-br from-green-500 to-emerald-600 w-16 h-16 rounded-xl flex items-center justify-center">
              <Lightbulb className="text-white" size={32} />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-white">숏폼 주제 찾기</h1>
              <p className="text-gray-300 mt-1">AI가 맞춤형 숏폼 아이디어를 자동으로 추천합니다</p>
            </div>
          </div>

          <Card className="mb-8">
            <div className="space-y-6">
              <Input
                label="주제 분야"
                placeholder="예: 요리, 운동, 금융, 여행"
                value={niche}
                onChange={(e) => setNiche(e.target.value)}
                helperText="어떤 분야의 콘텐츠를 만들고 싶으신가요?"
              />
              <Input
                label="타겟 시청자 (선택사항)"
                placeholder="예: 20대 직장인, 학생, 주부"
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
              />
              <Input
                label="콘텐츠 스타일 (선택사항)"
                placeholder="예: 유머, 교육, 감동"
                value={contentStyle}
                onChange={(e) => setContentStyle(e.target.value)}
              />

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">추천 개수</label>
                <div className="flex gap-2">
                  {[3, 5, 10].map((num) => (
                    <button
                      key={num}
                      onClick={() => setCount(num)}
                      className={`flex-1 py-2 rounded-lg font-medium transition ${
                        count === num ? 'bg-green-500 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                      }`}
                    >
                      {num}개
                    </button>
                  ))}
                </div>
              </div>

              <Button onClick={findTopics} isLoading={loading} disabled={!niche.trim() || loading} className="w-full" size="lg">
                {loading ? 'AI가 주제를 찾는 중...' : '주제 추천 받기'}
              </Button>
            </div>
          </Card>

          {loading && (
            <Card className="text-center py-12">
              <LoadingSpinner size="lg" message="맞춤형 주제를 생성하고 있습니다..." />
            </Card>
          )}

          {result && !loading && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {result.topics?.map((topic, idx) => (
                  <Card key={topic.id} className="hover:scale-105 transition-transform">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-2xl font-bold text-green-400">#{idx + 1}</span>
                          <h3 className="text-xl font-bold text-white">{topic.title}</h3>
                        </div>
                        <p className="text-gray-300 mb-3">{topic.description}</p>
                      </div>
                      <div className="flex flex-col gap-1 ml-2">
                        <span className={`text-xs px-2 py-1 rounded ${
                          topic.difficulty === 'easy' ? 'bg-green-500/20 text-green-400' :
                          topic.difficulty === 'hard' ? 'bg-red-500/20 text-red-400' :
                          'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          {topic.difficulty === 'easy' ? '쉬움' : topic.difficulty === 'hard' ? '어려움' : '중간'}
                        </span>
                      </div>
                    </div>

                    <div className="bg-gray-700/50 rounded-lg p-3 mb-3">
                      <p className="text-sm text-gray-400 mb-1">🎣 훅 (첫 문장)</p>
                      <p className="text-white font-medium">&ldquo;{topic.hook}&rdquo;</p>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mb-3">
                      <div className="bg-gray-700/30 rounded p-2">
                        <div className="text-xs text-gray-400">예상 조회수</div>
                        <div className="text-green-400 font-bold">{(topic.estimatedViews / 1000).toFixed(1)}K</div>
                      </div>
                      <div className="bg-gray-700/30 rounded p-2">
                        <div className="text-xs text-gray-400">경쟁도</div>
                        <div className="text-white font-bold">{topic.competitionLevel}</div>
                      </div>
                      <div className="bg-gray-700/30 rounded p-2">
                        <div className="text-xs text-gray-400">타겟</div>
                        <div className="text-white text-sm">{topic.targetAudience}</div>
                      </div>
                      <div className="bg-gray-700/30 rounded p-2">
                        <div className="text-xs text-gray-400">바이럴 가능성</div>
                        <div className="text-yellow-400 font-bold">{topic.viralPotential}/10</div>
                      </div>
                    </div>

                    <div className="mb-3">
                      <div className="text-xs text-gray-400 mb-2">키워드</div>
                      <div className="flex flex-wrap gap-1">
                        {topic.keywords.map((kw, i) => (
                          <span key={i} className="text-xs px-2 py-1 bg-blue-500/20 text-blue-300 rounded">#{kw}</span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="text-xs text-gray-400 mb-2">💡 제작 팁</div>
                      <ul className="text-sm text-gray-300 space-y-1">
                        {topic.tips.map((tip, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-green-400">•</span>
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Card>
                ))}
              </div>

              {result.marketInsights && (
                <Card>
                  <div className="flex items-center gap-3 mb-6">
                    <TrendingUp className="text-purple-400 w-6 h-6" />
                    <h2 className="text-2xl font-bold text-white">시장 인사이트</h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-gray-700/50 rounded-lg p-4">
                      <h4 className="text-gray-400 text-sm mb-2">📊 트렌드 분석</h4>
                      <p className="text-white">{result.marketInsights.trendAnalysis}</p>
                    </div>
                    <div className="bg-gray-700/50 rounded-lg p-4">
                      <h4 className="text-gray-400 text-sm mb-2">⏰ 최적 업로드 시간</h4>
                      <p className="text-white">{result.marketInsights.bestTiming}</p>
                    </div>
                    <div className="bg-gray-700/50 rounded-lg p-4">
                      <h4 className="text-gray-400 text-sm mb-2">❤️ 시청자 선호도</h4>
                      <p className="text-white">{result.marketInsights.audiencePreference}</p>
                    </div>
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

