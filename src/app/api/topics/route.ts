import { NextRequest, NextResponse } from 'next/server';
import { generateWithHuggingFace } from '@/lib/ai-services';
import { safeJsonParse } from '@/lib/utils';
import type { TopicsResponse } from '@/types';

export async function POST(req: NextRequest) {
  try {
    const { niche, targetAudience, contentStyle, count = 5 } = await req.json();

    if (!niche?.trim()) {
      return NextResponse.json({ error: '주제 분야를 입력해주세요.' }, { status: 400 });
    }

    const systemPrompt = '당신은 유튜브 숏폼 콘텐츠 전문가입니다. 바이럴 가능성이 높고 실행 가능한 주제를 추천합니다.';

    const userPrompt = `유튜브 숏폼에 최적화된 주제를 ${count}개 추천해주세요:

분야: ${niche}
${targetAudience ? `타겟: ${targetAudience}` : ''}
${contentStyle ? `스타일: ${contentStyle}` : ''}

JSON 형식으로 응답:
{
  "topics": [
    {
      "id": "unique-id",
      "title": "제목 (10자 이내)",
      "description": "설명 (50자 이내)",
      "hook": "첫 문장",
      "difficulty": "easy|medium|hard",
      "estimatedViews": 숫자,
      "keywords": ["키워드"],
      "targetAudience": "타겟층",
      "competitionLevel": "낮음|중간|높음",
      "viralPotential": 1-10,
      "tips": ["팁1", "팁2"]
    }
  ],
  "marketInsights": {
    "trendAnalysis": "트렌드 분석",
    "bestTiming": "최적 시간",
    "audiencePreference": "시청자 선호도"
  }
}`;

    const result = await generateWithHuggingFace(userPrompt, systemPrompt, { temperature: 0.8, maxTokens: 3000 });
    
    const topics = safeJsonParse<TopicsResponse>(result, {
      topics: [{
        id: 'fallback-1',
        title: '추천 주제',
        description: result.slice(0, 100),
        hook: '흥미로운 콘텐츠를 만들어보세요!',
        difficulty: 'medium',
        estimatedViews: 10000,
        keywords: niche.split(' '),
        targetAudience: targetAudience || '일반 시청자',
        competitionLevel: '중간',
        viralPotential: 7,
        tips: ['자세한 내용은 AI 응답을 확인하세요']
      }],
      marketInsights: {
        trendAnalysis: '분석 진행 중',
        bestTiming: '오후 6-9시',
        audiencePreference: '짧고 명확한 콘텐츠'
      }
    });

    return NextResponse.json({ success: true, data: topics });
  } catch (error) {
    console.error('주제 추천 오류:', error);
    return NextResponse.json(
      { error: 'AI 분석 중 오류가 발생했습니다.', details: error instanceof Error ? error.message : '알 수 없는 오류' },
      { status: 500 }
    );
  }
}

