// 20종 점심 메뉴 데이터베이스
const MENU_POOL = [
  {
    name: "제육볶음",
    emoji: "🥘",
    desc: "빨간 양념과 불향의 유혹",
    roast: "거짓말하지 마세요. 당신의 뇌는 이미 상추 위에 쌈장과 마늘을 올리고 있습니다."
  },
  {
    name: "왕돈까스",
    emoji: "🍛",
    desc: "바삭한 튀김옷과 달콤한 소스",
    roast: "부먹이냐 찍먹이냐를 무의식적으로 계산하느라 손가락이 굳었습니다. 경양식 수프부터 들이키세요."
  },
  {
    name: "김치찌개",
    emoji: "🍲",
    desc: "보글보글 끓는 한국인의 소울푸드",
    roast: "한국인의 DNA가 '이걸 왜 패스해?'라며 반란을 일으켰습니다. 라면사리 추가가 시급합니다."
  },
  {
    name: "마라탕",
    emoji: "🌶️",
    desc: "얼얼하고 중독적인 마라 수혈",
    roast: "혈중 마라 농도가 바닥을 쳐서 반응이 늦어진 겁니다. 당장 분모자와 꿔바로우 담으러 가세요."
  },
  {
    name: "순대국밥",
    emoji: "🥣",
    desc: "뜨끈하고 든든한 뚝배기 한 그릇",
    roast: "뜨끈한 국물 생각에 동공이 흔들렸습니다. 새우젓과 다대기 풀 준비 하십시오."
  },
  {
    name: "초밥",
    emoji: "🍣",
    desc: "입안에서 녹는 신선한 네타",
    roast: "통장 잔고와 식욕이 정면 충돌하면서 반사신경이 멈칫했습니다. 오늘은 플렉스하는 날입니다."
  },
  {
    name: "수제버거",
    emoji: "🍔",
    desc: "육즙 가득 패티와 짭짤한 감자튀김",
    roast: "감자튀김의 짭짤한 냄새가 뇌리에 스치면서 손가락이 일시 마비되었습니다."
  },
  {
    name: "쌀국수",
    emoji: "🍜",
    desc: "속이 확 풀리는 깊고 진한 육수",
    roast: "어제 먹은 자극적인 음식들 때문에 위장이 간절히 해장을 요청하고 있습니다."
  },
  {
    name: "짬뽕",
    emoji: "🔥",
    desc: "해물 가득 얼큰한 불맛 국물",
    roast: "짜장면과 짬뽕 사이에서 내적 갈등을 겪느라 클릭이 늦어졌습니다. 탕수육 소자도 함께 시키세요."
  },
  {
    name: "닭가슴살 샐러드",
    emoji: "🥗",
    desc: "죄책감 제로의 클린한 한 끼",
    roast: "다이어트 양심 때문에 차마 바로 쳐내지 못했군요. 하지만 진짜 배고픈 건 숨길 수 없습니다."
  },
  {
    name: "떡볶이 & 튀김",
    emoji: "🍢",
    desc: "매콤달콤 분식 풀코스",
    roast: "오징어 튀김을 떡볶이 국물에 찍어 먹는 상상을 하느라 골든타임을 놓쳤습니다."
  },
  {
    name: "냉면",
    emoji: "🧊",
    desc: "살얼음 동동 쫄깃한 면발",
    roast: "물냉이냐 비냉이냐를 0.3초간 고민한 흔적이 뚜렷합니다. 고기 만두도 같이 시키세요."
  },
  {
    name: "라멘",
    emoji: "🍥",
    desc: "진한 돈코츠 육수와 반숙 계란",
    roast: "차슈와 반숙 계란 비주얼에 시선을 빼앗겨 PASS 타이밍을 완전히 놓쳤습니다."
  },
  {
    name: "파스타",
    emoji: "🍝",
    desc: "꾸덕한 크림 또는 매콤한 오일",
    roast: "면치기 욕구가 무의식 속에서 폭발했습니다. 마늘빵 추가까지 이미 뇌가 합의했습니다."
  },
  {
    name: "비빔밥",
    emoji: "🥬",
    desc: "고소한 참기름과 나물의 조화",
    roast: "건강과 맛을 동시에 챙기려는 합리화 회로가 돌아가면서 손가락이 느려졌습니다."
  },
  {
    name: "칼국수",
    emoji: "🥢",
    desc: "바지락 가득 시원한 손칼국수",
    roast: "겉절이 김치 한 점 올려 먹는 그림이 머릿속에 그려지면서 반사신경이 정지했습니다."
  },
  {
    name: "치킨마요 덮밥",
    emoji: "🍱",
    desc: "단짠단짠 실패 없는 한 그릇",
    roast: "마요네즈와 데리야끼 소스의 자극적인 조합 앞에서 본능이 패스를 거부했습니다."
  },
  {
    name: "부대찌개",
    emoji: "🥓",
    desc: "햄과 소시지, 치즈가 녹아든 국물",
    roast: "보글보글 끓는 햄 사리와 공깃밥 리필 생각에 뇌가 행복한 비명을 질렀습니다."
  },
  {
    name: "타코 & 부리또",
    emoji: "🌮",
    desc: "이국적인 향신료와 살사 소스",
    roast: "평범한 점심 루틴에서 탈출하고 싶은 욕망이 반응 속도를 늦췄습니다."
  },
  {
    name: "샌드위치 & 커피",
    emoji: "🥪",
    desc: "가볍고 산뜻한 브런치 스타일",
    roast: "점심시간을 아껴서 커피 한 잔의 여유를 즐기고 싶은 속마음이 들켰습니다."
  }
];

const QUESTIONS_PER_GAME = 12; // 20개 중 무작위 12개 출제
const TIME_LIMIT_MS = 2000;    // 카드당 제한 시간 2초

let menus = [];
let currentIndex = 0;
let cardStartTime = 0;
let mouseDistance = 0;
let lastMouseX = null;
let lastMouseY = null;
let timerInterval = null;
let countdownInterval = null;
let results = [];
let finalWorldCupWinner = null;

// DOM 요소
const startScreen = document.getElementById("start-screen");
const countdownScreen = document.getElementById("countdown-screen");
const gameScreen = document.getElementById("game-screen");
const resultScreen = document.getElementById("result-screen");
const worldcupScreen = document.getElementById("worldcup-screen");

const startBtn = document.getElementById("start-btn");
const passBtn = document.getElementById("pass-btn");
const restartBtn = document.getElementById("restart-btn");
const copyBtn = document.getElementById("copy-btn");
const worldcupBtn = document.getElementById("worldcup-btn");
const wcRestartBtn = document.getElementById("wc-restart-btn");
const wcCopyBtn = document.getElementById("wc-copy-btn");

const countdownNumber = document.getElementById("countdown-number");
const progressText = document.getElementById("progress-text");
const liveMetrics = document.getElementById("live-metrics");
const timerBar = document.getElementById("timer-bar");
const menuCard = document.getElementById("menu-card");
const menuEmoji = document.getElementById("menu-emoji");
const menuName = document.getElementById("menu-name");
const menuDesc = document.getElementById("menu-desc");

// Web Audio API 비프음
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function playBeep(freq = 600, duration = 0.08, type = "sine") {
  if (audioCtx.state === "suspended") audioCtx.resume();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + duration);
}

// 마우스 움직임 거리 측정
document.addEventListener("mousemove", (e) => {
  if (!gameScreen.classList.contains("active")) return;
  if (lastMouseX !== null && lastMouseY !== null) {
    const dx = e.clientX - lastMouseX;
    const dy = e.clientY - lastMouseY;
    mouseDistance += Math.sqrt(dx * dx + dy * dy);
  }
  lastMouseX = e.clientX;
  lastMouseY = e.clientY;
});

function shuffle(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

function switchScreen(target) {
  [startScreen, countdownScreen, gameScreen, resultScreen, worldcupScreen].forEach((s) =>
    s.classList.remove("active")
  );
  target.classList.add("active");
}

// 1단계: 시작 버튼 클릭 -> 3초 준비 카운트다운 실행
function beginSessionWithCountdown() {
  menus = shuffle(MENU_POOL).slice(0, QUESTIONS_PER_GAME);
  currentIndex = 0;
  results = [];
  finalWorldCupWinner = null;

  let count = 3;
  countdownNumber.textContent = count;
  switchScreen(countdownScreen);
  playBeep(440, 0.1, "sine");

  clearInterval(countdownInterval);
  countdownInterval = setInterval(() => {
    count--;
    if (count > 0) {
      countdownNumber.textContent = count;
      playBeep(440, 0.1, "sine");
    } else {
      clearInterval(countdownInterval);
      playBeep(880, 0.18, "triangle");
      switchScreen(gameScreen);
      showNextCard();
    }
  }, 1000);
}

// 2단계: 다음 메뉴 카드 표시
function showNextCard() {
  if (currentIndex >= menus.length) {
    finishGame();
    return;
  }

  const currentMenu = menus[currentIndex];
  progressText.textContent = `취조 문항 ${currentIndex + 1} / ${menus.length}`;
  menuEmoji.textContent = currentMenu.emoji;
  menuName.textContent = currentMenu.name;
  menuDesc.textContent = currentMenu.desc;
  menuCard.classList.remove("hesitating");

  cardStartTime = Date.now();
  mouseDistance = 0;
  timerBar.style.width = "100%";

  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    const elapsed = Date.now() - cardStartTime;
    const remainingRatio = Math.max(0, 1 - elapsed / TIME_LIMIT_MS);
    timerBar.style.width = `${remainingRatio * 100}%`;

    liveMetrics.textContent = `망설임: ${(elapsed / 1000).toFixed(2)}s | 떨림: ${Math.round(mouseDistance)}px`;

    if (elapsed > 750) {
      menuCard.classList.add("hesitating");
    }

    if (elapsed >= TIME_LIMIT_MS) {
      recordChoice(true);
    }
  }, 30);
}

// PASS 클릭 또는 시간 초과 기록
function recordChoice(isTimeout = false) {
  clearInterval(timerInterval);
  const elapsed = isTimeout ? TIME_LIMIT_MS : Date.now() - cardStartTime;
  const dist = Math.round(mouseDistance);

  // 무의식 갈망 지수 공식: 반응시간(ms) + 커서이동거리(px)*0.6 + 시간초과 보너스(600)
  const desireScore = Math.round(elapsed + dist * 0.6 + (isTimeout ? 600 : 0));

  results.push({
    ...menus[currentIndex],
    elapsedMs: elapsed,
    elapsedSec: (elapsed / 1000).toFixed(2),
    distance: dist,
    isTimeout,
    score: desireScore
  });

  playBeep(isTimeout ? 220 : 520, 0.09, isTimeout ? "sawtooth" : "sine");
  currentIndex++;
  showNextCard();
}

// 3단계: 최종 진단서 분석 및 출력
function finishGame() {
  playBeep(880, 0.25, "triangle");
  switchScreen(resultScreen);

  // 전체 평균 반응 시간 계산
  const totalMs = results.reduce((acc, item) => acc + item.elapsedMs, 0);
  const avgSec = (totalMs / results.length / 1000).toFixed(2);

  // 갈망 지수 내림차순 정렬
  results.sort((a, b) => b.score - a.score);
  const winner = results[0];
  const diffSec = (winner.elapsedSec - avgSec).toFixed(2);
  const diffText = diffSec >= 0 ? `+${diffSec}s 지연` : `${diffSec}s`;

  const now = new Date();
  document.getElementById("diag-date").textContent =
    `판독 시각: ${now.toLocaleTimeString("ko-KR")} | 평균 반응 속도: ${avgSec}초`;

  document.getElementById("winner-emoji").textContent = winner.emoji;
  document.getElementById("winner-name").textContent = winner.name;

  // 커서 움직임 여부에 따른 맞춤형 근거 문장 생성
  const tremorDesc =
    winner.distance > 15
      ? `커서가 ${winner.distance}px만큼 흔들리며 멈칫했습니다.`
      : `마우스조차 움직이지 못할 정도로 손가락이 굳었습니다.`;

  const reasonPrefix = winner.isTimeout
    ? `당신의 평균 PASS 속도는 ${avgSec}초였지만, '${winner.name}' 앞에서는 ${winner.elapsedSec}초간 뇌가 정지해 차마 누르지 못했습니다.`
    : `평균(${avgSec}초)보다 ${diffSec}초 더 긴 ${winner.elapsedSec}초간 망설였고, ${tremorDesc}`;

  document.getElementById("roast-text").textContent = `${reasonPrefix} ${winner.roast}`;

  // 정밀 분석 그리드 채우기
  document.getElementById("analysis-breakdown").innerHTML = `
    <div class="stat-item">
      <span class="stat-label">반응 지연</span>
      <span class="stat-val highlight">${winner.elapsedSec}s (${diffText})</span>
    </div>
    <div class="stat-item">
      <span class="stat-label">커서 떨림</span>
      <span class="stat-val">${winner.distance}px</span>
    </div>
    <div class="stat-item">
      <span class="stat-label">총 갈망 지수</span>
      <span class="stat-val highlight">${winner.score}점</span>
    </div>
  `;

  // TOP 3 리스트 생성
  const rankingList = document.getElementById("ranking-list");
  rankingList.innerHTML = "";
  results.slice(0, 3).forEach((item, idx) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${idx + 1}위. ${item.emoji} ${item.name}</span>
      <div>
        <span style="color:#475569; margin-right:6px;">${item.elapsedSec}s / ${item.distance}px</span>
        <span class="score-pill">${item.score}점</span>
      </div>
    `;
    rankingList.appendChild(li);
  });
}

// 4단계: TOP 3 이상형 월드컵 로직
function startTop3WorldCup() {
  switchScreen(worldcupScreen);
  document.getElementById("wc-arena").style.display = "grid";
  document.getElementById("wc-champion-box").style.display = "none";

  const first = results[0];
  const second = results[1];
  const third = results[2];

  // 준결승전: 2위 vs 3위
  renderWorldCupMatch({
    badge: "준결승전 (2위 vs 3위)",
    title: "결승 진출전을 선택하세요",
    subtitle: `1위 '${first.name}'와 최종 맞붙을 도전자를 고르세요`,
    leftItem: { ...second, seed: "무의식 2위" },
    rightItem: { ...third, seed: "무의식 3위" },
    onSelect: (semiWinner) => {
      playBeep(660, 0.12, "sine");
      // 최종 결승전: 1위 vs 준결승 승자
      renderWorldCupMatch({
        badge: "🔥 최종 결승전 (FINAL)",
        title: "오늘의 점심을 최종 확정하세요",
        subtitle: "무의식 1위 본심과 치열하게 올라온 도전자의 대결",
        leftItem: { ...first, seed: "무의식 1위" },
        rightItem: { ...semiWinner, seed: "준결승 승자" },
        onSelect: (champion) => {
          playBeep(980, 0.25, "triangle");
          showWorldCupChampion(champion, first);
        }
      });
    }
  });
}

function renderWorldCupMatch({ badge, title, subtitle, leftItem, rightItem, onSelect }) {
  document.getElementById("wc-round-badge").textContent = badge;
  document.getElementById("wc-title").textContent = title;
  document.getElementById("wc-subtitle").textContent = subtitle;

  const arena = document.getElementById("wc-arena");
  arena.innerHTML = `
    <div class="wc-card" id="wc-left">
      <span class="wc-seed">${leftItem.seed}</span>
      <div class="wc-emoji">${leftItem.emoji}</div>
      <div class="wc-name">${leftItem.name}</div>
      <div class="wc-stat">${leftItem.score}점 (${leftItem.elapsedSec}s)</div>
    </div>
    <div class="wc-vs">VS</div>
    <div class="wc-card" id="wc-right">
      <span class="wc-seed">${rightItem.seed}</span>
      <div class="wc-emoji">${rightItem.emoji}</div>
      <div class="wc-name">${rightItem.name}</div>
      <div class="wc-stat">${rightItem.score}점 (${rightItem.elapsedSec}s)</div>
    </div>
  `;

  document.getElementById("wc-left").onclick = () => onSelect(leftItem);
  document.getElementById("wc-right").onclick = () => onSelect(rightItem);
}

function showWorldCupChampion(champion, originalFirst) {
  finalWorldCupWinner = champion;
  document.getElementById("wc-round-badge").textContent = "🏆 최종 판결 완료";
  document.getElementById("wc-title").textContent = "더 이상 고민은 사치입니다";
  document.getElementById("wc-subtitle").textContent = "지금 바로 자리에서 일어나 출발하세요";
  document.getElementById("wc-arena").style.display = "none";

  const champBox = document.getElementById("wc-champion-box");
  champBox.style.display = "block";

  document.getElementById("champ-emoji").textContent = champion.emoji;
  document.getElementById("champ-name").textContent = champion.name;

  const isUpset = champion.name !== originalFirst.name;
  document.getElementById("champ-comment").textContent = isUpset
    ? `무의식 1위였던 '${originalFirst.name}'을 꺾고 '${champion.name}'이(가) 역전 우승했습니다! 이성적 판단과 본능이 합의한 완벽한 메뉴입니다.`
    : `역시 무의식은 거짓말을 하지 않습니다! 취조 결과 1위였던 '${champion.name}'이(가) 이상형 월드컵까지 제패했습니다.`;
}

// 이벤트 리스너
startBtn.addEventListener("click", beginSessionWithCountdown);
passBtn.addEventListener("click", () => recordChoice(false));
restartBtn.addEventListener("click", beginSessionWithCountdown);
worldcupBtn.addEventListener("click", startTop3WorldCup);
wcRestartBtn.addEventListener("click", beginSessionWithCountdown);

document.addEventListener("keydown", (e) => {
  if (e.code === "Space" && gameScreen.classList.contains("active")) {
    e.preventDefault();
    recordChoice(false);
  }
});

// 결과 공유하기 (진단서)
copyBtn.addEventListener("click", () => {
  const winner = results[0];
  const shareText = `[〈"아무거나" 병동〉 거짓말 탐지 결과]\n🚨 본심 적발 1위: ${winner.emoji} ${winner.name} (갈망지수 ${winner.score}점)\n⏱️ 망설임: ${winner.elapsedSec}초 / 커서 떨림: ${winner.distance}px\n💬 소견: ${winner.roast}`;
  navigator.clipboard.writeText(shareText).then(() => {
    copyBtn.textContent = "✅ 진단서 복사 완료!";
    setTimeout(() => {
      copyBtn.textContent = "📋 단톡방에 진단서 공유하기";
    }, 2000);
  });
});

// 월드컵 최종 승자 공유하기
wcCopyBtn.addEventListener("click", () => {
  if (!finalWorldCupWinner) return;
  const shareText = `[〈"아무거나" 병동〉 TOP 3 월드컵 최종 판결]\n🏆 오늘의 점심 확정: ${finalWorldCupWinner.emoji} ${finalWorldCupWinner.name}\n📊 무의식 갈망 지수: ${finalWorldCupWinner.score}점 (망설임 ${finalWorldCupWinner.elapsedSec}초)\n👉 더 이상 "아무거나" 금지! 지금 바로 출발합니다.`;
  navigator.clipboard.writeText(shareText).then(() => {
    wcCopyBtn.textContent = "✅ 최종 결정 복사 완료!";
    setTimeout(() => {
      wcCopyBtn.textContent = "📋 최종 결정 메뉴 단톡방 공유하기";
    }, 2000);
  });
});