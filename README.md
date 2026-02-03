# 일본어 단어 퀴즈 | 日本語クイズ

일본어 단어 퀴즈와 연락처 수집(Resend 이메일 전송) 웹사이트입니다.

## 기능

- **일본어 → 한국어** / **한국어 → 일본어** 퀴즈 (10문제, 4지선다)
- **연락처**: "일본인 친구를 만나고 싶으면 누르세요" 버튼 → 이름·전화번호·이메일 입력 → 제출 시 **keepyourstar0331@gmail.com** 으로 Resend로 이메일 전송

## 로컬에서 보기만 (연락처 제출 불가)

1. `index.html`을 브라우저에서 열기
2. 또는 `npx serve .` 후 `http://localhost:3000` 접속

## 연락처 이메일 전송까지 사용하려면 (Resend + Vercel)

1. [Resend](https://resend.com) 가입 후 **API Key** 발급
2. [Vercel](https://vercel.com)에 프로젝트 배포
3. Vercel 프로젝트 설정 → Environment Variables에 추가:
   - `RESEND_API_KEY` = Resend API Key
4. 배포 후 사이트 URL에서 연락처 폼 제출 시 `keepyourstar0331@gmail.com` 으로 메일 전송됨

**로컬에서 API 테스트:**

```bash
npm install
npx vercel dev
```

브라우저에서 `http://localhost:3000` 접속 후 연락처 제출 시 로컬 API가 호출됩니다. `RESEND_API_KEY`는 Vercel 프로젝트에 설정하거나 `.env.local`에 넣어 두세요.

## 파일 구성

- `index.html` - 페이지 구조 (퀴즈 + 연락 버튼·모달)
- `styles.css` - 스타일
- `app.js` - 퀴즈 로직, 연락처 모달·폼 제출
- `api/send-email.js` - Vercel Serverless Function (Resend로 이메일 전송)
- `package.json` - Resend 의존성

## 이메일 발신 주소

현재 `from`은 Resend 테스트용 `onboarding@resend.dev` 입니다. 본인 도메인으로 보내려면 Resend 대시보드에서 도메인 인증 후 `api/send-email.js`의 `from` 값을 수정하면 됩니다.
