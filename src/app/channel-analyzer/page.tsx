'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Card from '@/components/ui/Card';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { BarChart3, TrendingUp, Lightbulb, Target, Users } from 'lucide-react';
import { formatNumber } from '@/lib/utils';
import type { ChannelAnalysis } from '@/types';

export default function ChannelAnalyzer() {
  const [channelUrl, setChannelUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ChannelAnalysis | null>(null);

  const analyzeChannel = async () => {
    if (!channelUrl.trim()) {
      alert('채널 URL 또는 ID를 입력해주세요.');
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch('/api/channel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ channelUrl: channelUrl.trim() }),
      });

      const data = await response.json();
      if (data.success) {
        setResult(data.data);
      } else {
        alert(data.error || '분석 중 오류가 발생했습니다.');
      }
    } catch (error) {
      console.error('채널 분석 오류:', error);
      alert('서버 연결에 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-pink-900/20 to-gray-900 p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <div className="bg-gradient-to-br from-pink-500 to-rose-600 w-16 h-16 rounded-xl flex items-center justify-center">
              <BarChart3 className="text-white" size={32} />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-white">채널 분석</h1>
              <p className="text-gray-300 mt-1">AI가 유튜브 채널의 성장 전략을 자동으로 분석합니다</p>
            </div>
          </div>

          <Card className="mb-8">
            <div className="space-y-6">
              <Input
                label="채널 URL 또는 ID"
                placeholder="예: https://youtube.com/@channelname 또는 @channelname"
                value={channelUrl}
                onChange={(e) => setChannelUrl(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && !loading && analyzeChannel()}
                helperText="유튜브 채널 URL 또는 채널 ID를 입력하세요"
              />

              <Button onClick={analyzeChannel} isLoading={loading} disabled={!channelUrl.trim() || loading} className="w-full" size="lg">
                {loading ? 'AI가 채널을 분석 중...' : '채널 분석 시작'}
              </Button>
            </div>
          </Card>

          {loading && (
            <Card className="text-center py-12">
              <LoadingSpinner size="lg" message="채널 데이터를 수집하고 분석하고 있습니다..." />
            </Card>
          )}

          {result && !loading && (
            <div className="space-y-6">
              <Card>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                    <Users className="text-white" size={24} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">{result.channelTitle}</h2>
                    <p className="text-gray-400">채널 ID: {result.channelId}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-gray-700/50 rounded-lg p-4 text-center">
                    <div className="text-gray-400 text-sm mb-1">구독자</div>
                    <div className="text-2xl font-bold text-pink-400">{formatNumber(result.subscriberCount)}</div>
                  </div>
                  <div className="bg-gray-700/50 rounded-lg p-4 text-center">
                    <div className="text-gray-400 text-sm mb-1">총 조회수</div>
                    <div className="text-2xl font-bold text-blue-400">{formatNumber(result.viewCount)}</div>
                  </div>
                  <div className="bg-gray-700/50 rounded-lg p-4 text-center">
                    <div className="text-gray-400 text-sm mb-1">영상 수</div>
                    <div className="text-2xl font-bold text-green-400">{result.videoCount}</div>
                  </div>
                  <div className="bg-gray-700/50 rounded-lg p-4 text-center">
                    <div className="text-gray-400 text-sm mb-1">평균 조회수</div>
                    <div className="text-2xl font-bold text-purple-400">{formatNumber(result.averageViews)}</div>
                  </div>
                </div>
              </Card>

              <Card>
                <div className="flex items-center gap-3 mb-6">
                  <TrendingUp className="text-green-400 w-6 h-6" />
                  <h2 className="text-2xl font-bold text-white">주요 인사이트</h2>
                </div>
                <div className="space-y-3">
                  {result.insights?.map((insight, idx) => (
                    <div key={idx} className="bg-gradient-to-r from-pink-500/10 to-purple-500/10 rounded-lg p-4 border border-pink-500/20">
                      <p className="text-white flex items-start gap-3">
                        <span className="text-pink-400 font-bold mt-0.5">#{idx + 1}</span>
                        <span>{insight}</span>
                      </p>
                    </div>
                  ))}
                </div>
              </Card>

              <Card>
                <div className="flex items-center gap-3 mb-6">
                  <Lightbulb className="text-yellow-400 w-6 h-6" />
                  <h2 className="text-2xl font-bold text-white">실행 가능한 추천사항</h2>
                </div>
                <div className="space-y-3">
                  {result.recommendations?.map((rec, idx) => (
                    <div key={idx} className="bg-gray-700/50 rounded-lg p-4 border border-gray-600">
                      <p className="text-white flex items-start gap-3">
                        <span className="text-yellow-400 text-lg">💡</span>
                        <span>{rec}</span>
                      </p>
                    </div>
                  ))}
                </div>
              </Card>

              <Card>
                <div className="flex items-center gap-3 mb-6">
                  <Target className="text-blue-400 w-6 h-6" />
                  <h2 className="text-2xl font-bold text-white">종합 콘텐츠 전략</h2>
                </div>
                <div className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-lg p-6 border border-blue-500/20">
                  <p className="text-white text-lg leading-relaxed">{result.contentStrategy}</p>
                </div>
              </Card>

              {result.growthRate && (
                <Card>
                  <div className="flex items-center gap-3 mb-4">
                    <TrendingUp className="text-green-400 w-6 h-6" />
                    <h2 className="text-2xl font-bold text-white">성장률 분석</h2>
                  </div>
                  <div className="bg-gray-700/50 rounded-lg p-4">
                    <p className="text-white">{result.growthRate}</p>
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

