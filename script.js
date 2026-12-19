const days = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
const pad = (n, len = 2) => String(n).padStart(len, '0');

let currentIso = '';
let currentUnix = '';
let toastTimer = null;

const utcClockEl = document.getElementById('utc-clock');
const utcMsEl = document.getElementById('utc-ms');
const utcDateEl = document.getElementById('utc-date');
const dayPercentEl = document.getElementById('day-percent');
const dayProgressBarEl = document.getElementById('day-progress-bar');
const kstTimeEl = document.getElementById('kst-time');
const isoTimeEl = document.getElementById('iso-time');
const unixTimeEl = document.getElementById('unix-time');
const copyBtnEl = document.getElementById('copy-btn');
const toastEl = document.getElementById('toast');

const kstFormatter = new Intl.DateTimeFormat('ko-KR', {
  timeZone: 'Asia/Seoul',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false
});

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('show');
  }, 2000);
}

function copyText(text, label) {
  navigator.clipboard.writeText(text).then(() => {
    showToast(`${label} 복사 완료: ${text}`);
  });
}

function updateClock() {
  const now = new Date();

  const year = now.getUTCFullYear();
  const month = pad(now.getUTCMonth() + 1);
  const date = pad(now.getUTCDate());
  const day = days[now.getUTCDay()];
  const hours = now.getUTCHours();
  const minutes = now.getUTCMinutes();
  const seconds = now.getUTCSeconds();
  const ms = now.getUTCMilliseconds();

  // 시계 및 밀리초 업데이트
  utcClockEl.textContent = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  utcMsEl.textContent = `.${pad(ms, 3)}`;
  utcDateEl.textContent = `${year}. ${month}. ${date} (${day})`;

  // UTC 하루 진행률 (총 86,400초 기준)
  const elapsedSeconds = hours * 3600 + minutes * 60 + seconds + ms / 1000;
  const percent = ((elapsedSeconds / 86400) * 100).toFixed(2);
  dayPercentEl.textContent = `${percent}%`;
  dayProgressBarEl.style.width = `${percent}%`;

  // 부가 정보 업데이트
  currentIso = now.toISOString();
  currentUnix = String(Math.floor(now.getTime() / 1000));

  isoTimeEl.textContent = currentIso;
  unixTimeEl.textContent = currentUnix;
  kstTimeEl.textContent = kstFormatter.format(now);

  requestAnimationFrame(updateClock);
}

// 하단 메인 버튼 복사
copyBtnEl.addEventListener('click', () => {
  copyText(currentIso, 'ISO 8601');
});

// 개별 카드 클릭 복사
document.querySelectorAll('.card.clickable').forEach((card) => {
  card.addEventListener('click', () => {
    const type = card.dataset.copy;
    if (type === 'unix') copyText(currentUnix, 'Unix 타임스탬프');
    if (type === 'iso') copyText(currentIso, 'ISO 8601');
  });
});

requestAnimationFrame(updateClock);
