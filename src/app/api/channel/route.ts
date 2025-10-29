import { NextRequest, NextResponse } from 'next/server';
import { generateWithGemini } from '@/lib/ai-services';
import { safeJsonParse } from '@/lib/utils';
import type { ChannelAnalysis } from '@/types';

export async function POST(req: NextRequest) {
  try {
    const { channelUrl } = await req.json();

    if (!channelUrl?.trim()) {
      return NextResponse.json({ error: '채널 URL 또는 ID를 입력해주세요.' }, { status: 400 });
    }

    // YouTube API를 사용한 실제 데이터 가져오기는 API 키 설정 후 구현
    // 현재는 OpenAI로 전략 분석만 제공

    const systemPrompt = '당신은 유튜브 채널 성장 전문가입니다. 채널 데이터를 분석하고 실행 가능한 전략을 제시합니다.';

    const userPrompt = `유튜브 채널 분석 및 성장 전략을 제공해주세요:

채널 정보: ${channelUrl}

다음 JSON 형식으로 응답:
{
  "channelId": "channel-id",
  "channelTitle": "채널명",
  "subscriberCount": 10000,
  "viewCount": 500000,
  "videoCount": 50,
  "averageViews": 10000,
  "topVideos": [
    {
      "id": "video-id",
      "title": "영상 제목",
      "description": "설명",
      "viewCount": 50000,
      "likeCount": 1000,
      "commentCount": 100,
      "publishedAt": "2024-01-01",
      "thumbnail": "url"
    }
  ],
  "insights": [
    "인사이트1: 구체적인 발견사항",
    "인사이트2: 패턴 분석",
    "인사이트3: 강점/약점"
  ],
  "recommendations": [
    "추천1: 실행 가능한 조언",
    "추천2: 구체적인 개선 방안",
    "추천3: 성장 전략"
  ],
  "contentStrategy": "종합 콘텐츠 전략 (3-5문장)",
  "growthRate": "성장률 분석"
}

중요:
- 구체적이고 실행 가능한 조언
- 데이터 기반 분석
- 명확한 개선 방안`;

    const result = await generateWithGemini(systemPrompt ? `${systemPrompt}\n\n${userPrompt}` : userPrompt);
    
    const analysis = safeJsonParse<ChannelAnalysis>(result, {
      channelId: 'sample-id',
      channelTitle: '분석 대상 채널',
      subscriberCount: 10000,
      viewCount: 500000,
      videoCount: 50,
      averageViews: 10000,
      topVideos: [],
      insights: ['AI 분석이 완료되었습니다', result.slice(0, 200)],
      recommendations: ['자세한 내용은 AI 응답을 확인하세요'],
      contentStrategy: result.slice(0, 300),
      growthRate: '분석 중'
    });

    return NextResponse.json({ success: true, data: analysis });
  } catch (error) {
    console.error('채널 분석 오류:', error);
    return NextResponse.json(
      { error: 'AI 분석 중 오류가 발생했습니다.', details: error instanceof Error ? error.message : '알 수 없는 오류' },
      { status: 500 }
    );
  }
}

