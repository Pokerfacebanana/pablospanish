const basePhrases = [
  {
    zh: "我先看一下",
    es: "Déjame revisarlo primero.",
    slow: "Déjame / revisarlo / primero",
    swap: "Déjame confirmarlo primero.",
    tags: ["先", "查看", "工作"]
  },
  {
    zh: "等会儿再说",
    es: "Lo hablamos más tarde.",
    slow: "Lo hablamos / más tarde",
    swap: "Hablamos luego.",
    tags: ["稍后", "委婉", "聊天"]
  },
  {
    zh: "这个不太对",
    es: "Esto no está del todo bien.",
    slow: "Esto / no está / del todo bien",
    swap: "Aquí hay algo raro.",
    tags: ["问题", "委婉", "反馈"]
  },
  {
    zh: "我马上处理",
    es: "Me ocupo de esto enseguida.",
    slow: "Me ocupo / de esto / enseguida",
    swap: "Lo hago ahora mismo.",
    tags: ["马上", "处理", "工作"]
  },
  {
    zh: "我正在处理",
    es: "Estoy en ello.",
    slow: "Estoy / en ello",
    swap: "Necesito unos minutos más.",
    tags: ["进度", "被催", "短句"]
  },
  {
    zh: "我确认一下",
    es: "Déjame confirmarlo.",
    slow: "Déjame / confirmarlo",
    swap: "Lo que entiendo es que quieres que revise esto primero.",
    tags: ["确认", "任务", "工作"]
  },
  {
    zh: "先这样吧",
    es: "Dejémoslo así por ahora.",
    slow: "Dejémoslo así / por ahora",
    swap: "Por ahora está bien.",
    tags: ["暂时", "决定", "口头禅"]
  },
  {
    zh: "看情况吧",
    es: "Depende de cómo vaya.",
    slow: "Depende / de cómo vaya",
    swap: "Depende.",
    tags: ["判断", "口头禅", "自然"]
  },
  {
    zh: "我不确定这样行不行",
    es: "No estoy seguro de que funcione así.",
    slow: "No estoy seguro / de que funcione así",
    swap: "Quizás no funcione muy bien.",
    tags: ["不确定", "判断", "工作"]
  },
  {
    zh: "我给你更新一下进度",
    es: "Te doy una actualización rápida.",
    slow: "Te doy / una actualización rápida",
    swap: "Ya revisé el archivo.",
    tags: ["进度", "主动", "工作"]
  },
  {
    zh: "这样说自然吗",
    es: "¿Suena natural así?",
    slow: "¿Suena / natural / así?",
    swap: "¿Hay una forma más natural de decirlo?",
    tags: ["纠错", "学习", "自然"]
  },
  {
    zh: "我换个说法",
    es: "Espera, lo digo de otra forma.",
    slow: "Espera / lo digo / de otra forma",
    swap: "Lo que quiero decir es...",
    tags: ["修正", "救场", "口语"]
  }
];

const patternRules = [
  { match: ["先", "看"], phrase: basePhrases[0], habit: "你常用“先……”来争取时间，西语可用 Déjame... primero。" },
  { match: ["等", "再说"], phrase: basePhrases[1], habit: "你会用“等会儿/回头”缓冲，西语可用 más tarde / luego。" },
  { match: ["不太对", "不对", "怪"], phrase: basePhrases[2], habit: "你喜欢委婉指出问题，no está del todo bien 很适合。" },
  { match: ["马上", "现在"], phrase: basePhrases[3], habit: "你需要快速响应，enseguida / ahora mismo 很高频。" },
  { match: ["正在", "处理中", "处理"], phrase: basePhrases[4], habit: "你常汇报状态，Estoy en ello 是短而稳的工作句。" },
  { match: ["确认", "对吗"], phrase: basePhrases[5], habit: "你在任务前会确认，Déjame confirmarlo 很专业。" },
  { match: ["先这样", "暂时"], phrase: basePhrases[6], habit: "你常说“先/暂时”，por ahora 是核心短语。" },
  { match: ["看情况", "情况"], phrase: basePhrases[7], habit: "你会留弹性，Depende 是自然的“看情况”。" },
  { match: ["不确定", "行不行"], phrase: basePhrases[8], habit: "你会表达不确定，No estoy seguro de que... 很实用。" },
  { match: ["进度", "更新"], phrase: basePhrases[9], habit: "你适合练主动汇报，Te doy una actualización rápida 很自然。" },
  { match: ["自然", "说法"], phrase: basePhrases[10], habit: "你在追求自然表达，¿Suena natural así? 要常问。" },
  { match: ["换个说法", "说错"], phrase: basePhrases[11], habit: "说错时别停，用 Lo digo de otra forma 接住。" }
];

const drillSets = [
  ["Déjame revisarlo primero.", "Estoy en ello.", "Lo hablamos más tarde.", "Te lo mando enseguida.", "Si no funciona, lo cambiamos."],
  ["Quiero confirmar esto contigo.", "Te doy una actualización rápida.", "Ahora lo estoy cambiando.", "Cuando lo termine, te lo mando.", "¿Hay algo más que cambiar?"],
  ["A ver, déjame echarle un vistazo.", "Aquí hay algo raro.", "No es nada grave.", "Lo hago ahora mismo.", "Dejémoslo así por ahora."],
  ["¿Puedo decir algo?", "Quiero confirmar un detalle.", "No te escucho muy bien.", "Voy a volver a entrar en la reunión.", "Cuando vuelva, quiero añadir algo."],
  ["Espera, lo digo de otra forma.", "Lo que quiero decir es que necesito más tiempo.", "¿Suena natural así?", "Si lo digo mal, corrígeme.", "Déjame intentarlo otra vez."]
];

const chatScenes = [
  {
    bot: "¿Qué estás haciendo ahora?",
    hint: "Ahora estoy usando la computadora y practicando español.",
    follow: "Bien. ¿Y por qué aprendes español?"
  },
  {
    bot: "¿Puedes revisar esto ahora?",
    hint: "Déjame revisarlo primero y después te respondo.",
    follow: "Perfecto. ¿Qué dices si encuentras un problema?"
  },
  {
    bot: "¿Cómo va el trabajo?",
    hint: "Estoy en ello y necesito unos minutos más.",
    follow: "Vale. ¿Cómo me das una actualización rápida?"
  },
  {
    bot: "¿Qué haces cuando no entiendes algo?",
    hint: "Primero intento revisarlo otra vez. Si todavía no lo entiendo, pregunto.",
    follow: "Muy bien. ¿Puedes pedirme que lo explique más sencillo?"
  },
  {
    bot: "¿Quieres cambiarlo ahora?",
    hint: "No tengamos prisa. Veamos primero cómo queda.",
    follow: "Tiene sentido. ¿Y si no funciona?"
  }
];

const state = {
  selected: basePhrases[0],
  saved: JSON.parse(localStorage.getItem("spanishPhrasebook") || "[]"),
  habits: JSON.parse(localStorage.getItem("spanishHabits") || "[]"),
  progress: JSON.parse(localStorage.getItem("spanishProgress") || "{}"),
  today: JSON.parse(localStorage.getItem("spanishToday") || '{"date":"","count":0}'),
  drillIndex: 0,
  chatIndex: Number(localStorage.getItem("spanishChatIndex") || "0"),
  mediaRecorder: null,
  audioChunks: [],
  recordingUrl: "",
  installPrompt: null
};

const $ = (id) => document.getElementById(id);

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function addDays(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

function phraseKey(phrase) {
  return `${phrase.zh}::${phrase.es}`;
}

function friendlyDate(date) {
  if (!date || date <= todayKey()) return "今天";
  if (date === addDays(1)) return "明天";
  return date;
}

function normalize(text) {
  return text.trim().replace(/[。！？!?，,]/g, "");
}

function pickPhrase(input) {
  const raw = input.trim();
  const text = normalize(input);
  if (!text) return basePhrases[0];
  const rules = patternRules
    .map((item) => {
      const positions = item.match.map((word) => text.indexOf(word)).filter((index) => index >= 0);
      return { ...item, position: positions.length ? Math.min(...positions) : -1 };
    })
    .filter((item) => item.position >= 0)
    .sort((a, b) => a.position - b.position);
  if (rules.length) {
    rules.slice(0, 3).forEach((rule) => addHabit(rule.habit));
    const phrases = Array.from(new Map(rules.map((rule) => [rule.phrase.es, rule.phrase])).values()).slice(0, 3);
    if (phrases.length === 1) return { ...phrases[0], zh: raw || phrases[0].zh };
    return {
      zh: raw,
      es: phrases.map((phrase) => phrase.es).join(" "),
      slow: phrases.map((phrase) => phrase.slow).join(" / "),
      swap: phrases.map((phrase) => phrase.swap).join(" "),
      tags: Array.from(new Set(phrases.flatMap((phrase) => phrase.tags))).slice(0, 6)
    };
  }
  addHabit("你输入的是个人原话，先用 Quiero decir... 把它放进西语表达流程。");
  return {
    zh: text,
    es: `Quiero decir: "${text}". ¿Hay una forma más natural de decirlo?`,
    slow: "Quiero decir / ... / ¿Hay una forma más natural?",
    swap: "Lo que quiero decir es...",
    tags: ["个人句", "待优化", "纠错"]
  };
}

function addHabit(text) {
  const next = [text, ...state.habits.filter((item) => item !== text)].slice(0, 6);
  state.habits = next;
  localStorage.setItem("spanishHabits", JSON.stringify(next));
}

function countPractice() {
  const key = todayKey();
  if (state.today.date !== key) state.today = { date: key, count: 0 };
  state.today.count += 1;
  localStorage.setItem("spanishToday", JSON.stringify(state.today));
}

function getProgress(phrase = state.selected) {
  const key = phraseKey(phrase);
  return state.progress[key] || { count: 0, level: 0, last: "", due: todayKey(), needsReview: true };
}

function saveProgress() {
  localStorage.setItem("spanishProgress", JSON.stringify(state.progress));
}

function markPractice(mode) {
  const phrase = state.selected;
  const key = phraseKey(phrase);
  const old = getProgress(phrase);
  const level = mode === "review" ? 0 : mode === "easy" ? Math.min(old.level + 2, 5) : Math.min(old.level + 1, 5);
  const intervals = [0, 1, 2, 4, 7, 14];
  state.progress[key] = {
    count: old.count + 1,
    level,
    last: todayKey(),
    due: addDays(intervals[level]),
    needsReview: mode === "review"
  };
  countPractice();
  saveProgress();
  saveSelected(false);
  renderResult(phrase);
  renderPhrases();
  renderReview();
}

function renderResult(phrase) {
  state.selected = phrase;
  $("spanishLine").textContent = phrase.es;
  $("meaningLine").textContent = phrase.zh;
  $("slowRead").textContent = phrase.slow;
  $("swapLine").textContent = phrase.swap;
  $("patternTags").innerHTML = phrase.tags.map((tag) => `<span class="tag">${tag}</span>`).join("");
  renderStatus();
  renderHabits();
  renderToday();
}

function renderStatus() {
  const progress = getProgress();
  const status = progress.count
    ? `练过 ${progress.count} 次 · 熟练度 ${progress.level}/5`
    : "还没练过";
  $("statusLine").textContent = status;
  $("dueLine").textContent = progress.needsReview ? "现在复习" : friendlyDate(progress.due);
}

function renderHabits() {
  const habits = state.habits.length ? state.habits : ["输入一句你的中文口头禅，我会开始记录你的表达习惯。"];
  $("habitList").innerHTML = habits.map((habit) => `<div class="habit"><b>观察</b>${habit}</div>`).join("");
}

function renderToday() {
  if (state.today.date !== todayKey()) state.today = { date: todayKey(), count: 0 };
  $("todayCount").textContent = state.today.count;
}

function renderPhrases() {
  const query = normalize($("searchInput").value).toLowerCase();
  const merged = [...state.saved, ...basePhrases];
  const unique = Array.from(new Map(merged.map((item) => [`${item.zh}-${item.es}`, item])).values());
  const filtered = unique.filter((item) => {
    const haystack = `${item.zh} ${item.es} ${item.tags.join(" ")}`.toLowerCase();
    return haystack.includes(query);
  });
  $("savedCount").textContent = state.saved.length;
  $("phraseList").innerHTML = filtered.map((item, index) => `
    <article class="phrase-item">
      <strong>${item.es}</strong>
      <span>${item.zh}</span>
      <div class="phrase-meta">
        <em>${phraseMeta(item)}</em>
        <em>复习：${friendlyDate(getProgress(item).due)}</em>
      </div>
      <div class="phrase-actions">
        <button type="button" data-use="${index}">练这句</button>
        <button type="button" data-done="${index}">练过</button>
        <button type="button" data-say="${index}">播放</button>
      </div>
    </article>
  `).join("");
  document.querySelectorAll("[data-use]").forEach((button) => {
    button.addEventListener("click", () => renderResult(filtered[Number(button.dataset.use)]));
  });
  document.querySelectorAll("[data-say]").forEach((button) => {
    button.addEventListener("click", () => speak(filtered[Number(button.dataset.say)].es));
  });
  document.querySelectorAll("[data-done]").forEach((button) => {
    button.addEventListener("click", () => {
      renderResult(filtered[Number(button.dataset.done)]);
      markPractice("done");
    });
  });
}

function phraseMeta(phrase) {
  const progress = getProgress(phrase);
  if (!progress.count) return "未练过";
  return `练过 ${progress.count} 次`;
}

function isDue(phrase) {
  const progress = getProgress(phrase);
  return progress.needsReview || !progress.count || progress.due <= todayKey();
}

function renderReview() {
  const merged = [...state.saved, ...basePhrases];
  const unique = Array.from(new Map(merged.map((item) => [`${item.zh}-${item.es}`, item])).values());
  const due = unique.filter(isDue).slice(0, 8);
  $("reviewCount").textContent = due.length;
  $("reviewList").innerHTML = due.length
    ? due.map((item, index) => `
      <div class="review-item">
        <div>
          <strong>${item.es}</strong>
          <span>${item.zh} · ${phraseMeta(item)}</span>
        </div>
        <button type="button" class="small" data-review="${index}">复习</button>
      </div>
    `).join("")
    : `<div class="review-item"><div><strong>今天没有待复习</strong><span>可以随机练一句，或者输入新的中文习惯句。</span></div></div>`;
  document.querySelectorAll("[data-review]").forEach((button) => {
    button.addEventListener("click", () => renderResult(due[Number(button.dataset.review)]));
  });
}

function renderDrill() {
  const set = drillSets[state.drillIndex % drillSets.length];
  $("drillList").innerHTML = set.map((line) => `<li>${line}<button type="button" data-drill="${line}">▶</button></li>`).join("");
  document.querySelectorAll("[data-drill]").forEach((button) => {
    button.addEventListener("click", () => speak(button.dataset.drill));
  });
}

function speak(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "es-ES";
  utterance.rate = 0.92;
  window.speechSynthesis.speak(utterance);
}

function saveSelected(show = true) {
  const item = state.selected;
  const exists = state.saved.some((saved) => saved.zh === item.zh && saved.es === item.es);
  if (!exists) {
    state.saved.unshift(item);
    state.saved = state.saved.slice(0, 60);
    localStorage.setItem("spanishPhrasebook", JSON.stringify(state.saved));
  }
  if (show) renderReview();
  renderPhrases();
}

async function startRecording() {
  if (!navigator.mediaDevices || !window.MediaRecorder) {
    $("recordStatus").textContent = "此浏览器不支持录音";
    return;
  }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    state.audioChunks = [];
    state.mediaRecorder = new MediaRecorder(stream);
    state.mediaRecorder.ondataavailable = (event) => {
      if (event.data.size) state.audioChunks.push(event.data);
    };
    state.mediaRecorder.onstop = () => {
      const blob = new Blob(state.audioChunks, { type: "audio/webm" });
      if (state.recordingUrl) URL.revokeObjectURL(state.recordingUrl);
      state.recordingUrl = URL.createObjectURL(blob);
      $("recordingPlayer").src = state.recordingUrl;
      $("playRecordBtn").disabled = false;
      $("recordStatus").textContent = "已录音，可回听";
      stream.getTracks().forEach((track) => track.stop());
    };
    state.mediaRecorder.start();
    $("recordBtn").disabled = true;
    $("stopRecordBtn").disabled = false;
    $("recordStatus").textContent = "录音中";
  } catch (error) {
    $("recordStatus").textContent = "需要允许麦克风";
  }
}

function stopRecording() {
  if (state.mediaRecorder && state.mediaRecorder.state !== "inactive") {
    state.mediaRecorder.stop();
  }
  $("recordBtn").disabled = false;
  $("stopRecordBtn").disabled = true;
}

function currentScene() {
  return chatScenes[state.chatIndex % chatScenes.length];
}

function addMessage(role, text, label) {
  const log = $("chatLog");
  const item = document.createElement("div");
  item.className = `message ${role}`;
  item.innerHTML = `<small>${label}</small>${text}`;
  log.appendChild(item);
  log.scrollTop = log.scrollHeight;
}

function resetChat() {
  $("chatLog").innerHTML = "";
  const scene = currentScene();
  addMessage("bot", scene.bot, "对话伙伴");
  addMessage("bot", `可参考：${scene.hint}`, "提示");
  speak(scene.bot);
}

function responseCoach(text) {
  const clean = normalize(text).toLowerCase();
  if (!clean) return "Puedes responder con una frase corta.";
  if (/[\u4e00-\u9fff]/.test(clean)) {
    return pickPhrase(text).es;
  }
  if (clean.includes("computadora") || clean.includes("español")) {
    return "Muy natural. También puedes decir: Ahora estoy practicando español frente a la computadora.";
  }
  if (clean.includes("revis") || clean.includes("confirm")) {
    return "Suena bien. Una versión más natural: Déjame revisarlo primero y después te respondo.";
  }
  if (clean.includes("no entiendo") || clean.includes("pregunto")) {
    return "Bien. Puedes hacerlo más completo: Si todavía no lo entiendo, pregunto o pido una explicación más sencilla.";
  }
  if (clean.includes("funciona") || clean.includes("cambi")) {
    return "Buen intento. Puedes decir: Si no funciona, lo cambiamos más tarde.";
  }
  return "Se entiende. Para sonar más natural, añade una razón con porque o una continuación con después.";
}

function sendChat() {
  const input = $("chatInput");
  const text = input.value.trim();
  if (!text) return;
  addMessage("user", text, "你");
  const coached = responseCoach(text);
  addMessage("bot", `更自然可以说：${coached}`, "反馈");
  const scene = currentScene();
  addMessage("bot", scene.follow, "追问");
  input.value = "";
}

function startVoiceInput() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    addMessage("bot", "这个浏览器暂时不支持语音输入，可以先打字回答。", "系统");
    return;
  }
  const recognition = new SpeechRecognition();
  recognition.lang = "es-ES";
  recognition.interimResults = false;
  recognition.onresult = (event) => {
    $("chatInput").value = event.results[0][0].transcript;
  };
  recognition.onerror = () => addMessage("bot", "语音输入没有成功，可以再试一次或直接打字。", "系统");
  recognition.start();
}

$("generateBtn").addEventListener("click", () => {
  const phrase = pickPhrase($("phraseInput").value);
  renderResult(phrase);
});

$("randomBtn").addEventListener("click", () => {
  const phrase = basePhrases[Math.floor(Math.random() * basePhrases.length)];
  $("phraseInput").value = phrase.zh;
  renderResult(phrase);
});

$("saveBtn").addEventListener("click", saveSelected);
$("speakBtn").addEventListener("click", () => speak(state.selected.es));
$("markDoneBtn").addEventListener("click", () => markPractice("done"));
$("markReviewBtn").addEventListener("click", () => markPractice("review"));
$("markEasyBtn").addEventListener("click", () => markPractice("easy"));
$("recordBtn").addEventListener("click", startRecording);
$("stopRecordBtn").addEventListener("click", stopRecording);
$("playRecordBtn").addEventListener("click", () => $("recordingPlayer").play());
$("sendChatBtn").addEventListener("click", sendChat);
$("chatInput").addEventListener("keydown", (event) => {
  if (event.key === "Enter") sendChat();
});
$("voiceInputBtn").addEventListener("click", startVoiceInput);
$("newChatBtn").addEventListener("click", () => {
  state.chatIndex += 1;
  localStorage.setItem("spanishChatIndex", String(state.chatIndex));
  resetChat();
});
$("searchInput").addEventListener("input", renderPhrases);
$("nextDrillBtn").addEventListener("click", () => {
  state.drillIndex += 1;
  renderDrill();
});
$("resetBtn").addEventListener("click", () => {
  state.habits = [];
  localStorage.removeItem("spanishHabits");
  renderHabits();
});

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  state.installPrompt = event;
  $("installBtn").classList.remove("hidden");
});

$("installBtn").addEventListener("click", async () => {
  if (!state.installPrompt) return;
  state.installPrompt.prompt();
  await state.installPrompt.userChoice;
  state.installPrompt = null;
  $("installBtn").classList.add("hidden");
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

renderResult(state.selected);
renderPhrases();
renderDrill();
renderReview();
resetChat();
