// 일본어 단어 데이터 (일본어, 읽기, 한국어 뜻)
const VOCABULARY = [
  { ja: '水', reading: 'みず', ko: '물' },
  { ja: '火', reading: 'ひ', ko: '불' },
  { ja: '山', reading: 'やま', ko: '산' },
  { ja: '川', reading: 'かわ', ko: '강' },
  { ja: '人', reading: 'ひと', ko: '사람' },
  { ja: '日', reading: 'ひ', ko: '날/해' },
  { ja: '月', reading: 'つき', ko: '달' },
  { ja: '木', reading: 'き', ko: '나무' },
  { ja: '金', reading: 'きん', ko: '금속/금요일' },
  { ja: '土', reading: 'つち', ko: '흙' },
  { ja: '本', reading: 'ほん', ko: '책' },
  { ja: '車', reading: 'くるま', ko: '차' },
  { ja: '魚', reading: 'さかな', ko: '생선' },
  { ja: '犬', reading: 'いぬ', ko: '개' },
  { ja: '猫', reading: 'ねこ', ko: '고양이' },
  { ja: '食べる', reading: 'たべる', ko: '먹다' },
  { ja: '飲む', reading: 'のむ', ko: '마시다' },
  { ja: '行く', reading: 'いく', ko: '가다' },
  { ja: '来る', reading: 'くる', ko: '오다' },
  { ja: '見る', reading: 'みる', ko: '보다' },
  { ja: '聞く', reading: 'きく', ko: '듣다' },
  { ja: '読む', reading: 'よむ', ko: '읽다' },
  { ja: '書く', reading: 'かく', ko: '쓰다' },
  { ja: '話す', reading: 'はなす', ko: '말하다' },
  { ja: '勉強', reading: 'べんきょう', ko: '공부' },
  { ja: '学校', reading: 'がっこう', ko: '학교' },
  { ja: '友達', reading: 'ともだち', ko: '친구' },
  { ja: '家族', reading: 'かぞく', ko: '가족' },
  { ja: '朝', reading: 'あさ', ko: '아침' },
  { ja: '夜', reading: 'よる', ko: '밤' },
  { ja: '今日', reading: 'きょう', ko: '오늘' },
  { ja: '明日', reading: 'あした', ko: '내일' },
  { ja: '元気', reading: 'げんき', ko: '건강/기운' },
  { ja: '大好き', reading: 'だいすき', ko: '매우 좋아하다' },
  { ja: 'ありがとう', reading: 'ありがとう', ko: '감사합니다' },
  { ja: 'すみません', reading: 'すみません', ko: '죄송합니다' },
  { ja: 'おはよう', reading: 'おはよう', ko: '안녕(아침)' },
  { ja: 'こんにちは', reading: 'こんにちは', ko: '안녕하세요' },
  { ja: 'さようなら', reading: 'さようなら', ko: '안녕히 가세요' },
];

const QUIZ_COUNT = 10;

let currentMode = 'ja-to-ko';
let quizWords = [];
let currentIndex = 0;
let correctCount = 0;
let answered = false;

const elements = {
  quizSection: document.getElementById('quizSection'),
  quizPrompt: document.getElementById('quizPrompt'),
  quizWord: document.getElementById('quizWord'),
  quizReading: document.getElementById('quizReading'),
  choices: document.getElementById('choices'),
  feedback: document.getElementById('feedback'),
  feedbackText: document.getElementById('feedbackText'),
  nextBtn: document.getElementById('nextBtn'),
  startBtn: document.getElementById('startBtn'),
  scoreBar: document.getElementById('scoreBar'),
  scoreValue: document.getElementById('scoreValue'),
  scoreTotal: document.getElementById('scoreTotal'),
  resultOverlay: document.getElementById('resultOverlay'),
  resultScore: document.getElementById('resultScore'),
  resultMessage: document.getElementById('resultMessage'),
  retryBtn: document.getElementById('retryBtn'),
  modeJaToKo: document.getElementById('modeJaToKo'),
  modeKoToJa: document.getElementById('modeKoToJa'),
  contactBtn: document.getElementById('contactBtn'),
  contactOverlay: document.getElementById('contactOverlay'),
  contactClose: document.getElementById('contactClose'),
  contactForm: document.getElementById('contactForm'),
  contactName: document.getElementById('contactName'),
  contactPhone: document.getElementById('contactPhone'),
  contactEmail: document.getElementById('contactEmail'),
  contactStatus: document.getElementById('contactStatus'),
  contactSubmit: document.getElementById('contactSubmit'),
};

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getWrongChoices(correct, count = 3, field = 'ko') {
  const others = VOCABULARY
    .filter((w) => w[field] !== correct)
    .map((w) => w[field]);
  return shuffle(others).slice(0, Math.min(count, others.length));
}

function startQuiz() {
  quizWords = shuffle(VOCABULARY).slice(0, QUIZ_COUNT);
  currentIndex = 0;
  correctCount = 0;
  answered = false;
  elements.scoreTotal.textContent = QUIZ_COUNT;
  elements.scoreValue.textContent = '0';
  elements.startBtn.textContent = '다시 시작';
  elements.feedback.classList.remove('visible');
  elements.nextBtn.style.display = 'none';
  elements.feedbackText.textContent = '';
  elements.feedbackText.className = 'feedback-text';
  showQuestion();
}

function showQuestion() {
  if (currentIndex >= quizWords.length) {
    showResult();
    return;
  }

  answered = false;
  const word = quizWords[currentIndex];
  const isJaToKo = currentMode === 'ja-to-ko';

  elements.quizPrompt.textContent = isJaToKo
    ? '다음 일본어의 뜻을 고르세요.'
    : '다음 한국어에 맞는 일본어를 고르세요.';

  if (isJaToKo) {
    elements.quizWord.textContent = word.ja;
    elements.quizReading.textContent = `(${word.reading})`;
    elements.quizWord.style.display = '';
    elements.quizReading.style.display = '';
  } else {
    elements.quizWord.textContent = word.ko;
    elements.quizReading.textContent = '';
    elements.quizWord.style.display = '';
    elements.quizReading.style.display = 'none';
  }

  const correctAnswer = isJaToKo ? word.ko : word.ja;
  const choices = isJaToKo
    ? shuffle([word.ko, ...getWrongChoices(word.ko, 3, 'ko')])
    : shuffle([word.ja, ...getWrongChoices(word.ja, 3, 'ja')]);

  elements.choices.innerHTML = '';
  choices.forEach((text) => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.textContent = text;
    btn.addEventListener('click', () => handleAnswer(btn, text, correctAnswer));
    elements.choices.appendChild(btn);
  });

  elements.feedback.classList.remove('visible');
  elements.nextBtn.style.display = 'none';
  elements.feedbackText.textContent = '';
  elements.feedbackText.className = 'feedback-text';
}

function handleAnswer(clickedBtn, selected, correct) {
  if (answered) return;
  answered = true;

  const isCorrect = selected === correct;
  if (isCorrect) {
    correctCount++;
    elements.scoreValue.textContent = correctCount;
  }

  clickedBtn.classList.add(isCorrect ? 'correct' : 'wrong');
  if (!isCorrect) {
    const correctBtn = [...elements.choices.querySelectorAll('.choice-btn')].find(
      (b) => b.textContent === correct
    );
    if (correctBtn) correctBtn.classList.add('correct');
  }

  elements.choices.querySelectorAll('.choice-btn').forEach((b) => {
    b.disabled = true;
  });

  elements.feedbackText.textContent = isCorrect ? '정답입니다!' : '틀렸습니다.';
  elements.feedbackText.className = 'feedback-text ' + (isCorrect ? 'correct' : 'wrong');
  elements.feedback.classList.add('visible');
  elements.nextBtn.style.display = 'inline-block';
}

function nextQuestion() {
  currentIndex++;
  showQuestion();
}

function showResult() {
  const pct = Math.round((correctCount / quizWords.length) * 100);
  elements.resultScore.textContent = `${correctCount} / ${quizWords.length}`;
  elements.resultMessage.textContent =
    pct === 100
      ? '완벽해요!'
      : pct >= 70
        ? '잘했어요!'
        : '다시 도전해 보세요.';
  elements.resultOverlay.classList.add('visible');
}

function closeResult() {
  elements.resultOverlay.classList.remove('visible');
}

// Event listeners
elements.startBtn.addEventListener('click', startQuiz);
elements.nextBtn.addEventListener('click', nextQuestion);
elements.retryBtn.addEventListener('click', () => {
  closeResult();
  startQuiz();
});

elements.modeJaToKo.addEventListener('click', () => {
  if (currentMode === 'ja-to-ko') return;
  currentMode = 'ja-to-ko';
  elements.modeJaToKo.classList.add('active');
  elements.modeKoToJa.classList.remove('active');
});

elements.modeKoToJa.addEventListener('click', () => {
  if (currentMode === 'ko-to-ja') return;
  currentMode = 'ko-to-ja';
  elements.modeKoToJa.classList.add('active');
  elements.modeJaToKo.classList.remove('active');
});

// 연락처 모달
function openContactModal() {
  elements.contactOverlay.classList.add('visible');
  elements.contactStatus.textContent = '';
  elements.contactStatus.className = 'contact-status';
}

function closeContactModal() {
  elements.contactOverlay.classList.remove('visible');
}

elements.contactBtn.addEventListener('click', openContactModal);
elements.contactClose.addEventListener('click', closeContactModal);
elements.contactOverlay.addEventListener('click', (e) => {
  if (e.target === elements.contactOverlay) closeContactModal();
});

elements.contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = elements.contactName.value.trim();
  const phone = elements.contactPhone.value.trim();
  const email = elements.contactEmail.value.trim();
  if (!name || !phone || !email) return;

  elements.contactSubmit.disabled = true;
  elements.contactStatus.textContent = '전송 중...';
  elements.contactStatus.className = 'contact-status';

  try {
    const res = await fetch('/api/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, phone, email }),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok) {
      elements.contactStatus.textContent = '제출되었습니다. 연락드리겠습니다.';
      elements.contactStatus.className = 'contact-status success';
      elements.contactForm.reset();
      setTimeout(closeContactModal, 2000);
    } else {
      elements.contactStatus.textContent = data.message || '전송에 실패했습니다. 나중에 다시 시도해 주세요.';
      elements.contactStatus.className = 'contact-status error';
    }
  } catch (err) {
    elements.contactStatus.textContent = '네트워크 오류입니다. 나중에 다시 시도해 주세요.';
    elements.contactStatus.className = 'contact-status error';
  }
  elements.contactSubmit.disabled = false;
});

elements.scoreTotal.textContent = QUIZ_COUNT;
