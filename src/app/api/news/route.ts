import { NextRequest, NextResponse } from 'next/server';
import { generateWithGemini } from '@/lib/ai-services';
import { safeJsonParse } from '@/lib/utils';
import type { NewsAnalysis } from '@/types';

export async function POST(req: NextRequest) {
  try {
    const { keywords, category } = await req.json();

    if (!keywords?.trim()) {
      return NextResponse.json({ error: '키워드를 입력해주세요.' }, { status: 400 });
    }

    const prompt = `당신은 유튜브 콘텐츠 제작을 위한 전문 뉴스 분석가입니다.

키워드: ${keywords}
${category ? `카테고리: ${category}` : ''}

다음 JSON 형식으로 상세한 분석을 제공해주세요:
{
  "trends": [
    {"keyword": "트렌드", "score": 85, "growth": "증가", "description": "설명"}
  ],
  "topics": [
    {"title": "주제", "description": "설명", "potential": "높음", "competition": "중간"}
  ],
  "keywords": ["키워드1", "키워드2"],
  "strategy": {"approach": "접근법", "audience": "타겟", "format": "포맷"},
  "recommendations": ["조언1", "조언2"]
}

최소 5개의 트렌드, 5개의 주제, 10개의 키워드, 5개의 조언을 포함하세요.`;

    const result = await generateWithGemini(prompt);
    
    const analysis = safeJsonParse<NewsAnalysis>(result, {
      trends: [{ keyword: '분석 완료', score: 75, growth: '유지', description: result.slice(0, 100) }],
      topics: [{ title: '추천 주제', description: result.slice(0, 150), potential: '중간', competition: '중간' }],
      keywords: keywords.split(/[,\s]+/).slice(0, 10),
      strategy: { approach: '참고하세요', audience: '일반', format: '숏폼' },
      recommendations: ['자세한 내용은 AI 응답 참조']
    });

    return NextResponse.json({ success: true, data: analysis });
  } catch (error) {
    console.error('뉴스 분석 오류:', error);
    return NextResponse.json(
      { error: 'AI 분석 중 오류가 발생했습니다.', details: error instanceof Error ? error.message : '알 수 없는 오류' },
      { status: 500 }
    );
  }
}

