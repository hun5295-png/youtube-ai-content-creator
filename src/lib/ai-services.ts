// AI Services Integration - Google Gemini & Hugging Face
import { GoogleGenerativeAI } from '@google/generative-ai';
import { HfInference } from '@huggingface/inference';

// Google Gemini 클라이언트 (뉴스 분석, 대본 생성, 채널 분석)
export const genAI = new GoogleGenerativeAI(
  process.env.GOOGLE_API_KEY || ''
);

// Hugging Face 클라이언트 (주제 추천, 텍스트 생성)
export const hf = new HfInference(
  process.env.HUGGINGFACE_API_KEY || ''
);

// Hugging Face로 텍스트 생성
export async function generateWithHuggingFace(
  prompt: string,
  systemPrompt?: string,
  options?: {
    model?: string;
    temperature?: number;
    maxTokens?: number;
  }
) {
  try {
    const fullPrompt = systemPrompt
      ? `${systemPrompt}\n\n${prompt}`
      : prompt;

    const response = await hf.textGeneration({
      model: options?.model || 'meta-llama/Llama-3.2-3B-Instruct',
      inputs: fullPrompt,
      parameters: {
        max_new_tokens: options?.maxTokens || 2000,
        temperature: options?.temperature || 0.7,
        return_full_text: false,
      }
    });

    return response.generated_text || '';
  } catch (error) {
    console.error('Hugging Face API Error:', error);
    // Fallback to Gemini
    return await generateWithGemini(systemPrompt ? `${systemPrompt}\n\n${prompt}` : prompt);
  }
}

// Gemini로 텍스트 생성
export async function generateWithGemini(
  prompt: string,
  options?: {
    model?: string;
  }
) {
  try {
    const model = genAI.getGenerativeModel({
      model: options?.model || 'gemini-2.0-flash'
    });

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Gemini API Error:', error);
    throw new Error('Gemini API 호출 중 오류가 발생했습니다.');
  }
}

// YouTube API 헬퍼
export async function fetchYouTubeData(endpoint: string, params: Record<string, string>) {
  const queryParams = new URLSearchParams({
    key: process.env.YOUTUBE_API_KEY || '',
    ...params,
  });

  const response = await fetch(
    `https://www.googleapis.com/youtube/v3/${endpoint}?${queryParams}`
  );

  if (!response.ok) {
    throw new Error('YouTube API 호출 실패');
  }

  return response.json();
}

