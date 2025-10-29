'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Textarea from '@/components/ui/Textarea';
import Card from '@/components/ui/Card';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { FileText, Copy, Download } from 'lucide-react';
import type { Script } from '@/types';

export default function ScriptGenerator() {
  const [topic, setTopic] = useState('');
  const [duration, setDuration] = useState(30);
  const [customDuration, setCustomDuration] = useState('');
  const [style, setStyle] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Script | null>(null);

  const generateScript = async () => {
    if (!topic.trim()) {
      alert('주제를 입력해주세요.');
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch('/api/scripts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: topic.trim(), duration, style }),
      });

      const data = await response.json();
      if (data.success) {
        setResult(data.data);
      } else {
        alert(data.error || '대본 생성 중 오류가 발생했습니다.');
      }
    } catch (error) {
      console.error('대본 생성 오류:', error);
      alert('서버 연결에 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (result) {
      navigator.clipboard.writeText(result.fullScript);
      alert('대본이 클립보드에 복사되었습니다!');
    }
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900/20 to-gray-900 p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <div className="bg-gradient-to-br from-blue-500 to-cyan-600 w-16 h-16 rounded-xl flex items-center justify-center">
              <FileText className="text-white" size={32} />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-white">숏스 대본 생성기</h1>
              <p className="text-gray-300 mt-1">AI가 매력적인 숏폼 대본을 자동으로 작성합니다</p>
            </div>
          </div>

          <Card className="mb-8">
            <div className="space-y-6">
              <Input
                label="영상 주제"
                placeholder="예: 아침 루틴 공개, 맛집 리뷰, 운동 팁"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                helperText="어떤 내용의 영상을 만들고 싶으신가요?"
              />

              <Input
                label="스타일 (선택사항)"
                placeholder="예: 유머러스, 진지한, 감동적인"
                value={style}
                onChange={(e) => setStyle(e.target.value)}
              />

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">영상 길이</label>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="text-xs text-gray-400 mb-2 block">빠른 선택</label>
                    <div className="grid grid-cols-3 gap-2">
                      {[5, 10, 15, 30, 60, 180].map((d) => (
                        <button
                          key={d}
                          onClick={() => {
                            setDuration(d);
                            setCustomDuration('');
                          }}
                          className={`py-2 px-3 rounded-lg font-semibold transition text-sm ${
                            duration === d && !customDuration
                              ? 'bg-blue-500 text-white'
                              : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                          }`}
                        >
                          {d < 60 ? `${d}초` : `${d / 60}분`}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 mb-2 block">직접 입력 (5초 ~ 60분)</label>
                    <div className="flex gap-2">
                      <input
                        type="number"
                        min="5"
                        max="3600"
                        placeholder="예: 45"
                        value={customDuration}
                        onChange={(e) => {
                          const value = e.target.value;
                          if (value === '' || (Number(value) >= 5 && Number(value) <= 3600)) {
                            setCustomDuration(value);
                            if (value) setDuration(Number(value));
                          }
                        }}
                        className="flex-1 px-4 py-2 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <span className="flex items-center px-3 text-gray-400">초</span>
                    </div>
                    {customDuration && (
                      <div className="text-xs text-blue-300 mt-2">
                        {Number(customDuration) < 60
                          ? `${customDuration}초 영상`
                          : `${Math.floor(Number(customDuration) / 60)}분 ${Number(customDuration) % 60}초 영상`}
                      </div>
                    )}
                  </div>
                </div>
                <div className="bg-gray-700/50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-300">선택된 길이:</span>
                    <span className="text-lg font-bold text-white">
                      {duration < 60 ? `${duration}초` : duration === 60 ? '1분' : `${Math.floor(duration / 60)}분 ${duration % 60 ? `${duration % 60}초` : ''}`}
                    </span>
                  </div>
                  <div className="text-xs text-gray-400">
                    {duration <= 15 ? '🚀 숏폼 (훅이 중요!)' :
                     duration <= 60 ? '⚡ 표준 숏스' :
                     duration <= 180 ? '📺 중간 길이' :
                     '🎬 롱폼 콘텐츠'}
                  </div>
                </div>
              </div>

              <Button onClick={generateScript} isLoading={loading} disabled={!topic.trim() || loading} className="w-full" size="lg">
                {loading ? 'AI가 대본을 작성 중...' : '대본 생성하기'}
              </Button>
            </div>
          </Card>

          {loading && (
            <Card className="text-center py-12">
              <LoadingSpinner size="lg" message="완벽한 대본을 작성하고 있습니다..." />
            </Card>
          )}

          {result && !loading && (
            <div className="space-y-6">
              <Card>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-white">{result.title}</h2>
                  <div className="flex gap-2">
                    <Button onClick={copyToClipboard} variant="outline" size="sm">
                      <Copy className="w-4 h-4" />
                      복사
                    </Button>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg p-6 border border-blue-500/30">
                    <h3 className="text-blue-300 font-semibold mb-3 flex items-center gap-2">
                      <span>🎣</span> 훅 (처음 3초)
                    </h3>
                    <p className="text-white text-lg font-medium">&ldquo;{result.hook}&rdquo;</p>
                    <p className="text-gray-400 text-sm mt-2">시청자의 시선을 즉시 사로잡는 문장입니다!</p>
                  </div>

                  <div className="bg-gray-700/50 rounded-lg p-6">
                    <h3 className="text-gray-300 font-semibold mb-3">📝 본문</h3>
                    <div className="text-white whitespace-pre-wrap leading-relaxed">{result.body}</div>
                  </div>

                  <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-lg p-6 border border-green-500/30">
                    <h3 className="text-green-300 font-semibold mb-3">👆 행동 유도 (CTA)</h3>
                    <p className="text-white font-medium">{result.cta}</p>
                  </div>

                  <div className="bg-gray-700/30 rounded-lg p-6">
                    <h3 className="text-gray-300 font-semibold mb-3">📄 전체 대본</h3>
                    <Textarea
                      value={result.fullScript}
                      readOnly
                      rows={10}
                      className="font-mono text-sm"
                    />
                    <div className="mt-2 text-sm text-gray-400">
                      총 단어 수: {result.wordCount}개 | 예상 소요 시간: {duration}초
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-gray-700/50 rounded-lg p-6">
                      <h3 className="text-gray-300 font-semibold mb-4">💡 제작 팁</h3>
                      <ul className="space-y-2">
                        {result.tips?.map((tip, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-gray-300">
                            <span className="text-blue-400 mt-1">•</span>
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-gray-700/50 rounded-lg p-6">
                      <h3 className="text-gray-300 font-semibold mb-4">🏷️ 추천 해시태그</h3>
                      <div className="flex flex-wrap gap-2">
                        {result.hashtags?.map((tag, idx) => (
                          <span key={idx} className="px-3 py-1.5 bg-blue-500/20 text-blue-300 rounded-lg text-sm border border-blue-500/30">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

