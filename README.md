# 🎬 AI 콘텐츠 제작 도구

> Google Gemini & Hugging Face를 활용한 유튜브 콘텐츠 자동화 시스템

[![Next.js](https://img.shields.io/badge/Next.js-16.0.1-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38bdf8?logo=tailwind-css)](https://tailwindcss.com/)

## ✨ 주요 기능

### 1️⃣ 블로그/뉴스 분석기
- 🔍 실시간 트렌드 분석
- 📊 인기 키워드 추출
- 💡 맞춤형 주제 추천
- **사용 AI**: Google Gemini

### 2️⃣ 숏폼 주제 찾기
- 🎯 사용자 맞춤 추천
- 📈 바이럴 가능성 분석
- 🏆 경쟁도 평가
- **사용 AI**: Hugging Face

### 3️⃣ 숏스 대본 생성기
- ⚡ 10/30/60초 대본 자동 생성
- 🎣 강력한 훅 생성
- 📝 완벽한 CTA 포함
- **사용 AI**: Google Gemini

### 4️⃣ 채널 분석
- 📊 채널 데이터 분석
- 💼 성장 전략 제시
- 🎯 실행 가능한 인사이트
- **사용 AI**: Google Gemini

## 🚀 빠른 시작

### 1. 저장소 클론
```bash
git clone https://github.com/YOUR_USERNAME/youtube-ai-content-creator.git
cd youtube-ai-content-creator
```

### 2. 의존성 설치
```bash
npm install
```

### 3. 환경 변수 설정
`.env.local` 파일을 생성하고 API 키를 입력하세요:

```env
# Google Gemini API
GOOGLE_API_KEY=your_google_gemini_api_key

# Hugging Face API
HUGGINGFACE_API_KEY=your_huggingface_api_key

# YouTube Data API (선택사항)
YOUTUBE_API_KEY=your_youtube_api_key
```

### 4. 개발 서버 실행
```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 접속

## 📦 프로덕션 빌드

```bash
npm run build
npm run start
```

## 🌐 Vercel 배포

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/youtube-ai-content-creator)

1. Vercel 계정으로 로그인
2. GitHub 저장소 연결
3. 환경 변수 설정:
   - `GOOGLE_API_KEY`
   - `HUGGINGFACE_API_KEY`
   - `YOUTUBE_API_KEY` (선택)
4. Deploy 클릭!

## 🛠️ 기술 스택

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS 4
- **AI**: Google Gemini, Hugging Face
- **Icons**: Lucide React
- **Animation**: Framer Motion

## 📂 프로젝트 구조

```
src/
├── app/
│   ├── api/              # API 라우트
│   │   ├── news/         # 뉴스 분석 API
│   │   ├── topics/       # 주제 추천 API
│   │   ├── scripts/      # 대본 생성 API
│   │   └── channel/      # 채널 분석 API
│   ├── news-analyzer/    # 뉴스 분석기 페이지
│   ├── topic-finder/     # 주제 찾기 페이지
│   ├── script-generator/ # 대본 생성기 페이지
│   └── channel-analyzer/ # 채널 분석 페이지
├── components/           # 재사용 컴포넌트
│   └── ui/              # UI 컴포넌트
├── lib/                 # 유틸리티 & AI 서비스
└── types/               # TypeScript 타입 정의
```

## 🔑 API 키 발급

### Google Gemini
1. [Google AI Studio](https://aistudio.google.com/app/apikey) 접속
2. "Get API Key" 클릭
3. API 키 복사

### Hugging Face
1. [Hugging Face](https://huggingface.co/settings/tokens) 접속
2. "New token" 생성
3. API 키 복사

### YouTube Data API (선택)
1. [Google Cloud Console](https://console.cloud.google.com/) 접속
2. YouTube Data API v3 활성화
3. API 키 생성

## 💡 사용 예시

### 뉴스 분석
```
입력: "인공지능, 블록체인"
→ 트렌드 분석, 키워드 추출, 주제 추천
```

### 주제 찾기
```
입력: 분야 "요리", 타겟 "20대", 스타일 "유머"
→ 5개의 맞춤형 숏폼 주제 추천
```

### 대본 생성
```
입력: "아침 루틴 공개", 30초
→ 완벽한 30초 대본 생성 (훅 + 본문 + CTA)
```

## 🤝 기여

이슈와 PR을 환영합니다!

## 📄 라이선스

MIT License

## 🙏 감사

- [Next.js](https://nextjs.org/)
- [Google Gemini](https://ai.google.dev/)
- [Hugging Face](https://huggingface.co/)
- [Tailwind CSS](https://tailwindcss.com/)

---

Made with ❤️ by AI Content Creator Team
