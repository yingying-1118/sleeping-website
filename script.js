const 計畫資料 = {
  desk: { 標題: "桌邊醒腦計畫", 說明: "不用離開座位太久，先讓身體和注意力一起醒來。", 步驟: [["喝一杯水", "200–300 ml"], ["站起來走動", "2 分鐘"], ["看向遠處", "20 秒 × 3 次"]] },
  home: { 標題: "居家充電計畫", 說明: "如果時間允許，短暫休息通常比硬撐更有效。", 步驟: [["設定鬧鐘小睡", "10–20 分鐘"], ["打開窗戶接觸光線", "2 分鐘"], ["醒來後喝水伸展", "2 分鐘"]] },
  drive: { 標題: "安全優先計畫", 說明: "感到睏時請不要勉強上路。先停下來休息，才是最快的安全選擇。", 步驟: [["停在安全的地方", "現在"], ["小睡一下", "15–20 分鐘"], ["確認清醒再出發", "不急"]] }
};

const 入睡資料 = {
  brain: { 標籤: "腦袋太忙放鬆計畫", 說明: "不用逼自己立刻睡著，先慢慢讓思緒降下來。", 步驟: [["寫下明天要做的事", "把待辦暫時交給紙張。"], ["試試 4－6 呼吸", "吸氣 4 秒、吐氣 6 秒，做 10 次。"], ["從腳趾開始放鬆", "慢慢感受每個部位變得柔軟。"]] },
  phone: { 標籤: "放下手機入睡計畫", 說明: "螢幕越遠，睡意越有機會靠近。", 步驟: [["設定 10 分鐘鬧鐘", "最後看完就把手機放到床外。"], ["調暗房間燈光", "讓身體知道今天準備結束。"], ["換成輕鬆的聲音", "可聽安靜音樂或白噪音，不再滑動。"]] },
  wake: { 標籤: "半夜醒來回睡計畫", 說明: "醒來很正常，重點是別讓自己越來越緊張。", 步驟: [["先不要看時間", "避免開始計算還能睡多久。"], ["保持昏暗與安靜", "不開大燈，也先別拿手機。"], ["20 分鐘仍睡不著", "到昏暗處做安靜活動，有睡意再回床。"]] }
};

const 卡片 = document.querySelectorAll(".place-card");
const 標題 = document.getElementById("plan-title");
const 說明 = document.getElementById("plan-text");
const 清單 = document.getElementById("plan-list");
const 安全提醒 = document.getElementById("safety");

卡片.forEach((卡片按鈕) => {
  卡片按鈕.addEventListener("click", () => {
    const 計畫 = 計畫資料[卡片按鈕.dataset.place];
    卡片.forEach((按鈕) => 按鈕.classList.remove("active"));
    卡片按鈕.classList.add("active");
    標題.textContent = 計畫.標題;
    說明.textContent = 計畫.說明;
    清單.innerHTML = 計畫.步驟.map((步驟) => `<li><b>${步驟[0]}</b><span>${步驟[1]}</span></li>`).join("");
    安全提醒.style.display = 卡片按鈕.dataset.place === "drive" ? "flex" : "none";
  });
});

let 剩餘秒數 = 300;
let 計時器;
const 開始按鈕 = document.getElementById("start-button");
const 計時區 = document.getElementById("timer");
const 時間文字 = document.getElementById("time-left");

function 更新時間() {
  const 分鐘 = String(Math.floor(剩餘秒數 / 60)).padStart(2, "0");
  const 秒數 = String(剩餘秒數 % 60).padStart(2, "0");
  時間文字.textContent = `${分鐘}:${秒數}`;
}

開始按鈕.addEventListener("click", () => {
  開始按鈕.hidden = true;
  計時區.hidden = false;
  clearInterval(計時器);
  計時器 = setInterval(() => {
    剩餘秒數 -= 1;
    更新時間();
    if (剩餘秒數 <= 0) {
      clearInterval(計時器);
      時間文字.textContent = "完成！";
    }
  }, 1000);
});

document.getElementById("stop-button").addEventListener("click", () => {
  clearInterval(計時器);
  剩餘秒數 = 300;
  更新時間();
  計時區.hidden = true;
  開始按鈕.hidden = false;
});

const 入睡按鈕 = document.querySelectorAll(".sleep-choice");
const 入睡標籤 = document.getElementById("sleep-label");
const 入睡說明 = document.getElementById("sleep-description");
const 入睡清單 = document.getElementById("sleep-list");

function 顯示入睡計畫(情境) {
  const 計畫 = 入睡資料[情境];
  入睡標籤.textContent = 計畫.標籤;
  入睡說明.textContent = 計畫.說明;
  入睡清單.innerHTML = 計畫.步驟.map((步驟) => `<li><b>${步驟[0]}</b><span>${步驟[1]}</span></li>`).join("");
}

入睡按鈕.forEach((按鈕) => {
  按鈕.addEventListener("click", () => {
    入睡按鈕.forEach((其他按鈕) => 其他按鈕.classList.remove("active"));
    按鈕.classList.add("active");
    顯示入睡計畫(按鈕.dataset.sleep);
  });
});

顯示入睡計畫("brain");
