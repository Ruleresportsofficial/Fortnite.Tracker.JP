// =======================
// 現在時刻
// =======================

function updateClock() {

  const now = new Date();

  const time =
    now.getHours().toString().padStart(2, "0") + ":" +
    now.getMinutes().toString().padStart(2, "0") + ":" +
    now.getSeconds().toString().padStart(2, "0");

  document.getElementById("clock").innerText =
    "現在時刻: " + time;
}

setInterval(updateClock, 1000);

updateClock();


// =======================
// ダウンタイムカウントダウン
// =======================

// 今日の23:00を設定
const targetDate = new Date();

targetDate.setHours(23);
targetDate.setMinutes(0);
targetDate.setSeconds(0);

function updateCountdown() {

  const now = new Date();

  const diff = targetDate - now;

  if (diff <= 0) {

    document.getElementById("countdown").innerText =
      "ダウンタイム開始";

    return;
  }

  const hours = Math.floor(diff / 1000 / 60 / 60);

  const minutes = Math.floor(
    (diff / 1000 / 60) % 60
  );

  const seconds = Math.floor(
    (diff / 1000) % 60
  );

  document.getElementById("countdown").innerText =
    `${hours}時間 ${minutes}分 ${seconds}秒`;
}

setInterval(updateCountdown, 1000);

updateCountdown();


// =======================
// サーバーステータス切り替え
// =======================

const statuses = [
  "🟢 オンライン",
  "🟡 メンテナンス中",
  "🔴 サーバーダウン"
];

let current = 0;

setInterval(() => {

  current++;

  if (current >= statuses.length) {
    current = 0;
  }

  document.getElementById("server-status").innerText =
    statuses[current];

}, 8000);