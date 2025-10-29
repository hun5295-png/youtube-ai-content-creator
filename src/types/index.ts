// 타입 정의

// 공통 API 응답
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// 뉴스 분석 결과
export interface NewsAnalysis {
  trends: Trend[];
  topics: Topic[];
  keywords: string[];
  strategy: ContentStrategy;
  recommendations: string[];
}

export interface Trend {
  keyword: string;
  score: number;
  growth: string;
  description: string;
}

export interface Topic {
  title: string;
  description: string;
  potential: string;
  competition: string;
}

export interface ContentStrategy {
  approach: string;
  audience: string;
  format: string;
}

// 주제 추천
export interface TopicRecommendation {
  id: string;
  title: string;
  description: string;
  hook: string;
  difficulty: 'easy' | 'medium' | 'hard';
  estimatedViews: number;
  keywords: string[];
  targetAudience: string;
  competitionLevel: string;
  viralPotential: number;
  tips: string[];
}

export interface TopicsResponse {
  topics: TopicRecommendation[];
  marketInsights?: {
    trendAnalysis: string;
    bestTiming: string;
    audiencePreference: string;
  };
}

// 대본
export interface Script {
  id: string;
  title: string;
  duration: 10 | 30 | 60;
  hook: string;
  body: string;
  cta: string;
  fullScript: string;
  wordCount: number;
  tips: string[];
  hashtags: string[];
}

// 채널 분석
export interface ChannelAnalysis {
  channelId: string;
  channelTitle: string;
  subscriberCount: number;
  viewCount: number;
  videoCount: number;
  averageViews: number;
  topVideos: Video[];
  insights: string[];
  recommendations: string[];
  contentStrategy: string;
  growthRate: string;
}

export interface Video {
  id: string;
  title: string;
  description: string;
  viewCount: number;
  likeCount: number;
  commentCount: number;
  publishedAt: string;
  thumbnail: string;
}

