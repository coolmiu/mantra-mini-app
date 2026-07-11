const spokenChants = [
  {
    suffix: "轻雨",
    line: "我允许自己慢一点，也允许今天不完美。",
    reading: "",
    meaning: "适合心里有点堵、又说不清原因的时候，先把对自己的要求放低一点。",
    type: "spoken",
    source: "",
    story: "",
  },
  {
    suffix: "晨灯",
    line: "愿我只看见眼前这一小步。",
    reading: "",
    meaning: "适合学习、工作或整理前使用，把注意力从结果拉回当前动作。",
    type: "spoken",
    source: "",
    story: "",
  },
  {
    suffix: "柔枝",
    line: "愿我柔软，也愿我有界。",
    reading: "",
    meaning: "适合关系里不安、期待或反复猜测时，提醒自己温柔不等于失去边界。",
    type: "spoken",
    source: "",
    story: "",
  },
  {
    suffix: "流金",
    line: "愿我看见机会，也愿我认真接住。",
    reading: "",
    meaning: "适合想提升财运、行动力或做决定时，把愿望落成一个现实动作。",
    type: "spoken",
    source: "",
    story: "",
  },
  {
    suffix: "夜息",
    line: "今天已经结束，我可以把身体交还给夜晚。",
    reading: "",
    meaning: "适合睡前放下复盘，把注意力慢慢放回身体和呼吸。",
    type: "spoken",
    source: "",
    story: "",
  },
  {
    suffix: "日冕",
    line: "愿我明亮，但不必刺眼。",
    reading: "",
    meaning: "适合需要表达、面试、出门或展示前，给自己一点柔和的勇气。",
    type: "spoken",
    source: "",
    story: "",
  },
];

const buddhistChants = [
  {
    suffix: "观音",
    line: "唵  嘛呢  叭咪  吽",
    reading: "om mani padme hum",
    meaning: "常称六字大明咒，适合作为慈悲、安定与回到呼吸的念诵。",
    type: "buddhist",
    source: "佛教传统中与观世音菩萨相关的六字大明咒。",
    story: "在汉传与藏传语境中常被用来培养慈悲心。这里作为安定练习，不承诺外在结果。",
  },
  {
    suffix: "文殊",
    line: "唵  阿  啰  巴  札  那  谛",
    reading: "om a ra pa ca na dhih",
    meaning: "文殊菩萨心咒常与智慧、学习和清明辨别相关。",
    type: "buddhist",
    source: "佛教传统中与文殊菩萨智慧法门相关的心咒。",
    story: "适合学习前短念几遍，把“我要马上变厉害”换成“我先看清这一题”。",
  },
  {
    suffix: "准提",
    line: "南无 飒哆喃 三藐三菩陀 俱胝南 怛侄他 唵 折隶 主隶 准提 娑婆诃",
    reading: "namo saptanam samyaksambuddha kotinam tadyatha om cale cule cundi svaha",
    meaning: "准提咒在汉传佛教中流传较广，这里借其“照见、清净、守护”的意象。",
    type: "buddhist",
    source: "汉传佛教准提法门相关咒语。",
    story: "关系情绪里使用它，不是求某人回应，而是提醒自己先照见真实心意。",
  },
  {
    suffix: "般若",
    line: "揭谛 揭谛 波罗揭谛 波罗僧揭谛 菩提 萨婆诃",
    reading: "gate gate paragate parasamgate bodhi svaha",
    meaning: "出自《般若波罗蜜多心经》末尾，意象是“渡过去、继续向前”。",
    type: "buddhist",
    source: "《般若波罗蜜多心经》末尾咒句。",
    story: "适合面对转变和行动时念，提醒自己把恐惧带上，也继续跨出一步。",
  },
  {
    suffix: "弥陀",
    line: "唵  阿弥  德瓦  舍",
    reading: "om ami dewa hrih",
    meaning: "阿弥陀佛心咒在一些佛教传统中与安住、归心和光明意象相连。",
    type: "buddhist",
    source: "与阿弥陀佛信仰相关的短咒语感参考。",
    story: "睡前使用时重点是归心与安稳，不替代睡眠问题的现实照护。",
  },
  {
    suffix: "药师",
    line: "喋雅他 唵 贝堪则 贝堪则 玛哈贝堪则 贝堪则 萨穆嘎德 梭哈",
    reading: "tayatha om bekandze bekandze maha bekandze bekandze radza samudgate svaha",
    meaning: "药师佛心咒常与疗愈、修复和愿身心安稳的意象相关。",
    type: "buddhist",
    source: "佛教传统中与药师佛修持相关的心咒。",
    story: "这里用于给自己一点修复感和勇气，不替代医疗、心理咨询或现实行动。",
  },
];

const intentions = [
  {
    id: "calm",
    icon: "☾",
    title: "焦虑",
    subtitle: "心跳很快，想先松一口气",
    color: "#c94747",
    accent: "#d7a849",
    category: "安定情绪",
    baseName: "月息",
    cardTitle: "焦虑也可以被轻轻放下",
    cardIntro: "你不需要马上解释它，只要先让它有地方停靠。",
    target: 7,
    fortune: "先把肩膀放低一点，答案会在你不那么用力的时候浮上来。",
    tone: "moon",
  },
  {
    id: "study",
    icon: "✦",
    title: "散乱",
    subtitle: "想专注，但脑子一直飘走",
    color: "#cf9ac4",
    accent: "#d7b44f",
    category: "专注情绪",
    baseName: "明意",
    cardTitle: "把光落在一件小事上",
    cardIntro: "不必立刻进入最佳状态，先完成一个很小的开始。",
    target: 9,
    fortune: "今天真正帮到你的不是灵感，而是一个完成了的小开始。",
    tone: "star",
  },
  {
    id: "love",
    icon: "♡",
    title: "想被爱",
    subtitle: "期待回应，也害怕受伤",
    color: "#eea9c6",
    accent: "#c98f4d",
    category: "关系情绪",
    baseName: "柔光",
    cardTitle: "温柔不是把自己交出去",
    cardIntro: "你可以靠近一个人，也可以稳稳地留在自己这里。",
    target: 7,
    fortune: "被喜欢之前，先练习不因为等待回应而失去自己。",
    tone: "love",
  },
  {
    id: "money",
    icon: "◇",
    title: "想变好",
    subtitle: "希望财运、机会和行动力回来",
    color: "#dda951",
    accent: "#9b6530",
    category: "行动情绪",
    baseName: "丰盛",
    cardTitle: "好运喜欢可以流动的地方",
    cardIntro: "把想要的东西变小一点，小到今天就能碰到它。",
    target: 8,
    fortune: "好运常常藏在你愿意整理的一张表、一次开口、一个报价里。",
    tone: "money",
  },
  {
    id: "sleep",
    icon: "◌",
    title: "疲惫",
    subtitle: "想休息，却还舍不得关机",
    color: "#9d8bc1",
    accent: "#d9b85c",
    category: "睡前情绪",
    baseName: "夜归",
    cardTitle: "夜晚可以替你保管今天",
    cardIntro: "不用再复盘了，先让身体替你把世界调暗。",
    target: 6,
    fortune: "今晚不用复盘人生，把明天交给明天的你。",
    tone: "sleep",
  },
  {
    id: "confidence",
    icon: "△",
    title: "胆怯",
    subtitle: "想站出来，但心里有点发抖",
    color: "#e2935a",
    accent: "#b64c35",
    category: "勇气情绪",
    baseName: "日轮",
    cardTitle: "你可以温柔地明亮",
    cardIntro: "勇气不是变得很硬，而是轻轻站回自己这一边。",
    target: 5,
    fortune: "你不必等到完全准备好，才配拥有一个开始。",
    tone: "sun",
  },
];

const moodGrid = document.querySelector("#moodGrid");
const homeScreen = document.querySelector("#homeScreen");
const cardScreen = document.querySelector("#cardScreen");
const backButton = document.querySelector("#backButton");
const shuffleButton = document.querySelector("#shuffleButton");
const randomMoodButton = document.querySelector("#randomMoodButton");
const chantButton = document.querySelector("#chantButton");
const playToneButton = document.querySelector("#playToneButton");
const favoriteButton = document.querySelector("#favoriteButton");

let selected = intentions[0];
let selectedDaily = getDailyContent(selected);
let chantCount = 0;
let audioContext;

function getDayNumber() {
  return new Date().getDate();
}

function getDailyIndex(offset = 0) {
  return getDayNumber() - 1 + offset;
}

function getDailyContent(item, offset = 0) {
  const itemIndex = intentions.findIndex((entry) => entry.id === item.id);
  const dayIndex = getDailyIndex(offset);
  const useBuddhist = (dayIndex + itemIndex) % 2 === 1;
  const pool = useBuddhist ? buddhistChants : spokenChants;
  const chant = pool[(dayIndex + itemIndex) % pool.length];

  return {
    ...item,
    chant,
    chantName: `${item.baseName}${chant.suffix}`,
    original: chant.line,
    reading: chant.reading,
    meaning: chant.meaning,
    source: chant.source,
    story: chant.story,
  };
}

function renderMoodGrid() {
  document.querySelector("#todayLabel").textContent = `情绪愿卡 · ${getDayNumber()}日`;
  moodGrid.innerHTML = intentions
    .map(
      (item) => `
        <button class="mood-card" style="--card-bg: ${item.color}; --card-accent: ${item.accent}" data-id="${item.id}">
          <i class="corner-gem top-left"></i>
          <i class="corner-gem top-right"></i>
          <i class="corner-gem bottom-left"></i>
          <i class="corner-gem bottom-right"></i>
          <span class="card-symbol">${item.icon}</span>
          <strong>${item.title}</strong>
          <small>${item.subtitle}</small>
          <b class="card-scroll">${item.baseName}</b>
        </button>
      `,
    )
    .join("");
}

function updateOptionalText(selector, value) {
  const element = document.querySelector(selector);
  element.textContent = value || "";
  element.hidden = !value;
}

function showCard(item, offset = 0) {
  selected = item;
  selectedDaily = getDailyContent(item, offset);
  chantCount = 0;

  document.querySelector("#emotionCard").style.setProperty("--detail-bg", selectedDaily.color);
  document.querySelector("#emotionCard").style.setProperty("--detail-accent", selectedDaily.accent);
  document.querySelector("#cardTheme").textContent = selectedDaily.category;
  document.querySelector("#cardTitle").textContent = selectedDaily.cardTitle;
  document.querySelector("#cardIntro").textContent = selectedDaily.cardIntro;
  document.querySelector("#cardSigil").textContent = selectedDaily.icon;
  document.querySelector("#chantCategory").textContent =
    `${selectedDaily.category} · ${selectedDaily.chant.type === "buddhist" ? "佛教咒语" : "口语祝愿"}`;
  document.querySelector("#chantName").textContent = selectedDaily.chantName;
  document.querySelector("#mantraOriginal").textContent = selectedDaily.original;
  updateOptionalText("#mantraReading", selectedDaily.reading);
  document.querySelector("#mantraMeaning").textContent = selectedDaily.meaning;
  document.querySelector("#originBlock").hidden = !selectedDaily.source && !selectedDaily.story;
  document.querySelector("#mantraSource").textContent = selectedDaily.source;
  document.querySelector("#mantraStory").textContent = selectedDaily.story;
  document.querySelector("#chantCount").textContent = "0";
  document.querySelector("#targetCount").textContent = `/ ${selectedDaily.target}`;
  chantButton.textContent = "完成一次";
  document.querySelector("#fortuneText").textContent = selectedDaily.fortune;
  favoriteButton.textContent = isFavorite(selectedDaily.id) ? "已收藏" : "收藏";

  homeScreen.hidden = true;
  cardScreen.hidden = false;
}

function getAudioContext() {
  audioContext ||= new AudioContext();
  return audioContext;
}

function playChime() {
  const ctx = getAudioContext();
  const now = ctx.currentTime;
  const notes = selectedDaily.tone === "sun" ? [523.25, 659.25, 783.99] : [392, 523.25, 659.25];

  notes.forEach((frequency, index) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = frequency;
    gain.gain.setValueAtTime(0, now + index * 0.18);
    gain.gain.linearRampToValueAtTime(0.12, now + index * 0.18 + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, now + index * 0.18 + 1.35);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now + index * 0.18);
    osc.stop(now + index * 0.18 + 1.4);
  });
}

function isFavorite(id) {
  return JSON.parse(localStorage.getItem("wish-card-favorites") || "[]").includes(id);
}

function toggleFavorite(id) {
  const favorites = JSON.parse(localStorage.getItem("wish-card-favorites") || "[]");
  const next = favorites.includes(id)
    ? favorites.filter((item) => item !== id)
    : [...favorites, id];
  localStorage.setItem("wish-card-favorites", JSON.stringify(next));
  favoriteButton.textContent = next.includes(id) ? "已收藏" : "收藏";
}

function pickRandomMood() {
  const random = Math.floor(Math.random() * intentions.length);
  const mood = intentions[random];
  showCard(mood, random + 1);
}

renderMoodGrid();

moodGrid.addEventListener("click", (event) => {
  const card = event.target.closest(".mood-card");
  if (!card) return;
  showCard(intentions.find((item) => item.id === card.dataset.id));
});

backButton.addEventListener("click", () => {
  cardScreen.hidden = true;
  homeScreen.hidden = false;
});

shuffleButton.addEventListener("click", pickRandomMood);
randomMoodButton.addEventListener("click", pickRandomMood);

chantButton.addEventListener("click", () => {
  chantCount = Math.min(chantCount + 1, selectedDaily.target);
  document.querySelector("#chantCount").textContent = String(chantCount);
  if (chantCount === selectedDaily.target) {
    chantButton.textContent = "今日已完成";
  }
});

playToneButton.addEventListener("click", playChime);

favoriteButton.addEventListener("click", () => toggleFavorite(selectedDaily.id));
