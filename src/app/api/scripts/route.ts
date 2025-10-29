import { NextRequest, NextResponse } from 'next/server';
import { generateWithGemini } from '@/lib/ai-services';
import { safeJsonParse } from '@/lib/utils';
import type { Script } from '@/types';

export async function POST(req: NextRequest) {
  try {
    const { topic, duration, style } = await req.json();

    if (!topic?.trim()) {
      return NextResponse.json({ error: '주제를 입력해주세요.' }, { status: 400 });
    }

    if (!duration || duration < 5 || duration > 3600) {
      return NextResponse.json({ error: '영상 길이는 5초에서 60분(3600초) 사이여야 합니다.' }, { status: 400 });
    }

    const systemPrompt = `당신은 10년 경력의 전문 유튜브 대본 작가입니다.
다음 특징을 가진 대본을 작성합니다:
- 시청자의 감정을 자극하는 강력한 스토리텔링
- 구체적이고 생생한 표현
- 드라마틱한 전개와 반전
- 시청자가 공감할 수 있는 상황 설정
- 유머와 위트가 담긴 표현
- 전문적이면서도 친근한 어조`;

    const formatDuration = () => {
      if (duration < 60) return `${duration}초`;
      const minutes = Math.floor(duration / 60);
      const seconds = duration % 60;
      return seconds ? `${minutes}분 ${seconds}초` : `${minutes}분`;
    };

    const contentType = duration <= 60 ? '숏폼' : duration <= 180 ? '중간 길이' : '롱폼';
    const scriptLength = duration <= 15 ? '매우 짧고 임팩트 있는' :
                        duration <= 60 ? '간결하고 핵심적인' :
                        duration <= 180 ? '상세하고 구조화된' :
                        '깊이 있고 포괄적인';

    const userPrompt = `${formatDuration()} 유튜브 ${contentType} 대본을 작성해주세요:

주제: ${topic}
${style ? `스타일: ${style}` : ''}

다음 JSON 형식으로 매우 상세하고 창의적인 대본을 작성하세요:
{
  "id": "unique-id",
  "title": "클릭을 유도하는 매력적인 제목 (이모지 포함, 궁금증 유발)",
  "duration": ${duration},
  "hook": "첫 3초에 시청자를 충격적으로 사로잡는 문장 (질문, 충격적 사실, 또는 강한 주장)",
  "body": "본문 (${scriptLength} 내용, ${duration <= 60 ? '빠른 전개와 펀치라인' : '기승전결 구조'}, 구체적인 예시와 생생한 묘사 포함, 감정적 몰입 유도)",
  "cta": "창의적이고 구체적인 행동 유도 (단순 구독 요청 X, 시청자 참여 유도)",
  "fullScript": "[화면 전환] 표시와 함께 완전한 촬영용 대본 (내레이션, 자막, 효과음 지시 포함)",
  "wordCount": 정확한 단어 수,
  "tips": ["구체적인 촬영 팁", "특별한 편집 효과", "감정 전달 연기 포인트", "소품/배경 추천", "BGM 분위기"],
  "hashtags": ["#트렌디한태그", "#관련태그" 등 최소 7개]
}

핵심 작성 지침:
- ${duration <= 15 ? '첫 1초가 생명! 충격적인 오프닝' : '골든 3초 룰 - 처음 3초에 모든 것을 걸어라'}
- ${formatDuration()} 분량: ${scriptLength} 대본으로 ${duration <= 30 ? '한 번에 한 가지 핵심 메시지만' : duration <= 60 ? '2-3개 핵심 포인트를 빠르게' : '완벽한 스토리 아크 구성'}
- 감정 곡선: ${duration <= 60 ? '즉시 클라이맥스 → 빠른 해결' : '도입 → 갈등 → 절정 → 해결'}
- 시각적 지시: 매 ${duration <= 30 ? '3-5초' : '5-10초'}마다 화면 전환 또는 시각적 변화
- 사운드 디자인: 효과음, BGM 변화 시점 명시
- 텍스트 오버레이: 핵심 단어/문구 강조 시점 표시
- ${duration <= 30 ? '마지막 3초에 강력한 CTA' : '자연스럽게 녹아든 CTA'}
- 예상 말하기 속도: 분당 ${duration <= 60 ? '150-180' : '140-160'}단어
- 반드시 포함: ${style ? style + ' 스타일의 특징적 요소' : '타겟 청중의 관심사와 언어'}
- 차별화 포인트: 다른 영상과 구별되는 독특한 접근법`;

    const result = await generateWithGemini(systemPrompt ? `${systemPrompt}\n\n${userPrompt}` : userPrompt);
    
    const script = safeJsonParse<Script>(result, {
      id: 'fallback-1',
      title: topic,
      duration,
      hook: '이 영상을 끝까지 보세요!',
      body: result.slice(0, 200),
      cta: '좋아요와 구독 부탁드립니다!',
      fullScript: result,
      wordCount: result.split(/\s+/).length,
      tips: ['자세한 내용은 AI 응답을 확인하세요'],
      hashtags: ['#shorts', '#유튜브']
    });

    return NextResponse.json({ success: true, data: script });
  } catch (error) {
    console.error('대본 생성 오류:', error);
    return NextResponse.json(
      { error: 'AI 분석 중 오류가 발생했습니다.', details: error instanceof Error ? error.message : '알 수 없는 오류' },
      { status: 500 }
    );
  }
}

