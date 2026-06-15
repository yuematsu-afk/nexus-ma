const questions = [
  {
    text: "社長以外にも、重要な経営判断を任せられる人がいますか？",
    area: "decision"
  },
  {
    text: "社長が不在でも、主要顧客との商談を進められる人がいますか？",
    area: "sales"
  },
  {
    text: "社長以外にも、銀行対応や資金繰りの状況を把握している人がいますか？",
    area: "finance"
  },
  {
    text: "主要顧客との関係を、社長以外の人も築けていますか？",
    area: "sales"
  },
  {
    text: "見積価格や値引きを、社長以外が一定範囲で決裁できていますか？",
    area: "decision"
  },
  {
    text: "採用、退職、評価などの人事判断を任せられる人がいますか？",
    area: "people"
  },
  {
    text: "重要な契約、パスワード、取引情報を、必要な人と共有できていますか？",
    area: "operations"
  },
  {
    text: "会社の3年後について、後継者候補や幹部と話し合えていますか？",
    area: "succession"
  },
  {
    text: "社長が1週間不在でも、売上や日常業務を維持できる状態ですか？",
    area: "operations"
  },
  {
    text: "社長自身が、現在の働き方を今後5年以上続けられる状態ですか？",
    area: "succession"
  }
];

const answerChoices = [
  { label: "概ねできている", score: 0 },
  { label: "一部できている", score: 1 },
  { label: "できていない", score: 2 }
];

const areaAdvice = {
  general: {
    title: "現在の体制を維持する",
    copy: "大きな偏りは見られません。現在の分担が担当者の退職や異動後も続くか、半年ごとに確認してください。"
  },
  multiple: {
    title: "複数領域を一つずつ切り分ける",
    copy: "同じ水準の課題が複数あります。最も短時間で移せる判断や情報を一つ選び、改善後に再診断してください。"
  },
  decision: {
    title: "意思決定の分散",
    copy: "金額や案件種別ごとの決裁基準を決め、社長以外が判断できる範囲を少しずつ広げることが第一歩です。"
  },
  sales: {
    title: "顧客関係の組織化",
    copy: "主要顧客との接点を複数人に増やし、商談履歴や重要情報を会社の資産として残す必要があります。"
  },
  finance: {
    title: "資金情報の共有",
    copy: "資金繰り表、借入条件、金融機関の窓口を、信頼できる幹部と共有するところから始めます。"
  },
  people: {
    title: "幹部と後継者の育成",
    copy: "役職だけでなく、任せる判断と責任範囲を明文化し、実際の経営判断を経験してもらう必要があります。"
  },
  operations: {
    title: "業務と情報の標準化",
    copy: "社長しか知らない情報を洗い出し、緊急時に必要な順番で共有・文書化することが有効です。"
  },
  succession: {
    title: "5年後の経営体制",
    copy: "親族・社内・第三者を含め、誰に何を引き継ぐかを決める前に、希望条件と期限を整理しましょう。"
  }
};

const options = [
  {
    title: "権限移譲と業務標準化",
    description: "社内で決裁基準と業務手順を整え、社長不在でも回る範囲を増やす。"
  },
  {
    title: "幹部採用・後継者育成",
    description: "社内外から経営を担える人材を確保し、時間をかけて判断を移す。"
  },
  {
    title: "外部専門家への委託",
    description: "財務、人事、法務など、社長に集中する専門業務を外へ切り出す。"
  },
  {
    title: "業務提携・資本提携",
    description: "独立性を保ちながら、他社の人材、販路、資金を活用する。"
  },
  {
    title: "第三者への経営承継",
    description: "雇用や社名などの希望条件を定め、外部の企業や経営者へ段階的に引き継ぐ。"
  }
];

const campaignMessages = {
  absence: {
    eyebrow: "経営者のための緊急時セルフチェック",
    title: "明日から社長が<br><strong>90日不在</strong>でも、<br>会社は回りますか？",
    lead: "売上、決裁、資金繰り、顧客対応。社長に集中している仕事と、今から準備できる選択肢を10問で整理します。"
  },
  fatigue: {
    eyebrow: "休めない経営者のための無料セルフチェック",
    title: "社長が<strong>休めない会社</strong>を、<br>このまま続けますか？",
    lead: "自分に集中している仕事を見える化し、休める体制をつくる方法を、社内改善から提携・承継まで比較します。"
  },
  successor: {
    eyebrow: "後継者が未定の経営者へ",
    title: "後継者が<strong>決まっていない</strong>。<br>でも、今すぐ引退する必要はありません。",
    lead: "育成、外部採用、提携、第三者承継。何をいつから準備すべきか、現在の社長依存度から整理します。"
  }
};

const actionPlans = {
  general: {
    week: ["現在の分担を確認する", "社長以外が担っている判断と情報を一覧にし、属人化が移っていないか確認します。"],
    month: ["代理者を確認する", "主要担当者が不在の場合に、誰が代わるかを一つずつ決めます。"],
    quarter: ["再診断する", "体制変更や退職があれば再診断し、以前と比べて変化した領域を確認します。"]
  },
  multiple: {
    week: ["最小の一つを選ぶ", "複数の課題から、30分以内で共有できる情報や判断を一つ選びます。"],
    month: ["一領域だけ改善する", "同時に全部を変えず、一つの領域で担当者と基準を決めて運用します。"],
    quarter: ["変化を比較する", "再診断し、改善した領域と残った領域を分けて次の一手を決めます。"]
  },
  decision: {
    week: ["決裁を棚卸しする", "社長しか決められない事項を、金額・顧客・契約の三つに分けて書き出します。"],
    month: ["委譲基準を一つ決める", "低リスクの決裁を一つ選び、代理者と上限金額を決めて実際に任せます。"],
    quarter: ["不在時の決裁表を作る", "社長不在時に誰が何を判断するか、例外時の連絡先まで一覧化します。"]
  },
  sales: {
    week: ["主要顧客を確認する", "売上上位の顧客と、社長しか知らない関係・約束を洗い出します。"],
    month: ["接点を複数化する", "主要顧客との面談や連絡に、幹部や担当者を同席させます。"],
    quarter: ["顧客情報を会社に残す", "商談履歴、重要人物、契約上の注意点を共有できる形に整えます。"]
  },
  finance: {
    week: ["資金情報を一枚にする", "預金、借入、返済予定、金融機関窓口を一つの一覧にまとめます。"],
    month: ["共有相手を決める", "信頼できる幹部一人へ、資金繰り表の見方と更新方法を説明します。"],
    quarter: ["緊急資金手順を作る", "社長不在時の支払、借入相談、承認手順を金融機関とも確認します。"]
  },
  people: {
    week: ["任せたい役割を決める", "後継者という肩書ではなく、まず任せたい経営判断を三つ書き出します。"],
    month: ["判断を経験してもらう", "候補者に一つの判断を任せ、結果より判断過程を振り返ります。"],
    quarter: ["候補者を比較する", "社内育成、外部採用、提携先からの派遣を同じ条件で比較します。"]
  },
  operations: {
    week: ["止まる業務を特定する", "社長が一週間不在になる前提で、止まる業務と必要情報を書き出します。"],
    month: ["重要情報を共有する", "契約、パスワード、連絡先、定例業務を緊急度順に整理します。"],
    quarter: ["不在テストを行う", "社長が半日から一日、判断に入らない日を設け、止まった箇所を修正します。"]
  },
  succession: {
    week: ["希望条件を言語化する", "雇用、社名、取引先、引退時期など、守りたいものを順位づけします。"],
    month: ["選択肢を横並びにする", "親族、社内、外部人材、提携、第三者承継を期限と費用で比較します。"],
    quarter: ["期限を置いて再評価する", "半年後または決算後など、次に判断する日を決めて放置を防ぎます。"]
  }
};

let currentQuestion = 0;
let answers = [];
let latestResult = null;

const intro = document.querySelector("#diagnosis-intro");
const quizPanel = document.querySelector("#quiz-panel");
const resultPanel = document.querySelector("#result-panel");
const questionText = document.querySelector("#question-text");
const answerList = document.querySelector("#answer-list");
const progressLabel = document.querySelector("#progress-label");
const progressBar = document.querySelector("#progress-bar");
const backButton = document.querySelector("#back-button");

function readStorage(key, fallback = null) {
  try {
    return localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

function recordEvent(name, detail = {}) {
  let existing = [];
  try {
    existing = JSON.parse(readStorage("ninetyDayCheckEvents", "[]"));
  } catch {
    existing = [];
  }
  const source = getCampaignSource();
  const event = {
    name,
    detail: { ...detail, ...source },
    timestamp: new Date().toISOString()
  };
  existing.push(event);
  writeStorage("ninetyDayCheckEvents", JSON.stringify(existing.slice(-100)));
  sendAnalyticsEvent(event);
}

function getCampaignSource() {
  const parameters = new URLSearchParams(window.location.search);
  return {
    source: parameters.get("utm_source") || "direct",
    medium: parameters.get("utm_medium") || "none",
    campaign: parameters.get("utm_campaign") || "none",
    content: parameters.get("utm_content") || "none"
  };
}

function sendAnalyticsEvent(event) {
  const endpoint = window.SITE_CONFIG?.analyticsEndpoint || "";
  const consent = readStorage("ninetyDayAnalyticsConsent");
  if (!endpoint || consent !== "accepted") {
    return;
  }

  const safeEvent = {
    name: event.name,
    timestamp: event.timestamp,
    detail: {
      source: event.detail.source,
      medium: event.detail.medium,
      campaign: event.detail.campaign,
      content: event.detail.content,
      intent: event.detail.intent
    }
  };
  const body = JSON.stringify(safeEvent);

  if (navigator.sendBeacon) {
    navigator.sendBeacon(endpoint, new Blob([body], { type: "text/plain;charset=UTF-8" }));
    return;
  }

  fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=UTF-8" },
    body,
    keepalive: true
  }).catch(() => {});
}

function initializeOperator() {
  const operatorName = window.SITE_CONFIG?.operatorName || "";
  const serviceName = window.SITE_CONFIG?.serviceName || "";
  const contactEmail = window.SITE_CONFIG?.contactEmail || "";
  document.querySelectorAll("[data-operator-name]").forEach((element) => {
    element.textContent = operatorName || "社長不在90日診断";
  });
  document.querySelectorAll("[data-service-name]").forEach((element) => {
    element.textContent = serviceName || "NexusM&A";
  });

  if (!operatorName || !contactEmail) {
    document.querySelector("#configuration-warning").hidden = false;
    document.querySelectorAll("[data-consultation]").forEach((button) => {
      button.disabled = true;
      button.querySelector("span").textContent = "相談受付の開始後に利用できます";
    });
  }
}

function initializeCampaignMessage() {
  const content = getCampaignSource().content;
  const message = campaignMessages[content];
  if (!message) {
    return;
  }

  document.querySelector("#hero-eyebrow").textContent = message.eyebrow;
  document.querySelector("#hero-title").innerHTML = message.title;
  document.querySelector("#hero-lead").textContent = message.lead;
}

function initializeConsent() {
  const endpoint = window.SITE_CONFIG?.analyticsEndpoint || "";
  const consent = readStorage("ninetyDayAnalyticsConsent");
  const banner = document.querySelector("#consent-banner");

  if (endpoint && !consent) {
    banner.hidden = false;
  }

  document.querySelector("#accept-analytics").addEventListener("click", () => {
    writeStorage("ninetyDayAnalyticsConsent", "accepted");
    banner.hidden = true;
    recordEvent("analytics_consent_accepted");
  });

  document.querySelector("#decline-analytics").addEventListener("click", () => {
    writeStorage("ninetyDayAnalyticsConsent", "declined");
    banner.hidden = true;
  });
}

function startDiagnosis() {
  intro.hidden = true;
  resultPanel.hidden = true;
  quizPanel.hidden = false;
  currentQuestion = 0;
  answers = [];
  recordEvent("diagnosis_started");
  renderQuestion();
  document.querySelector("#diagnosis").scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderQuestion() {
  const question = questions[currentQuestion];
  progressLabel.textContent = `質問 ${currentQuestion + 1} / ${questions.length}`;
  progressBar.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
  progressBar.setAttribute("role", "progressbar");
  progressBar.setAttribute("aria-valuemin", "1");
  progressBar.setAttribute("aria-valuemax", String(questions.length));
  progressBar.setAttribute("aria-valuenow", String(currentQuestion + 1));
  progressBar.setAttribute("aria-label", `診断の進捗 ${currentQuestion + 1}問目`);
  questionText.textContent = question.text;
  answerList.innerHTML = "";

  answerChoices.forEach((choice) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-button";
    button.textContent = choice.label;
    if (answers[currentQuestion] === choice.score) {
      button.classList.add("selected");
      button.setAttribute("aria-pressed", "true");
    } else {
      button.setAttribute("aria-pressed", "false");
    }
    button.addEventListener("click", () => selectAnswer(choice.score));
    answerList.appendChild(button);
  });

  backButton.disabled = currentQuestion === 0;
}

function selectAnswer(score) {
  answers[currentQuestion] = score;

  if (currentQuestion < questions.length - 1) {
    currentQuestion += 1;
    renderQuestion();
    return;
  }

  showResult();
}

function goBack() {
  if (currentQuestion === 0) {
    return;
  }

  currentQuestion -= 1;
  renderQuestion();
}

function showResult() {
  const total = answers.reduce((sum, score) => sum + score, 0);
  const result = window.DIAGNOSIS_LOGIC.getAssessment(questions, answers);
  const priorityAreas = window.DIAGNOSIS_LOGIC.getPriorityAreas(questions, answers);
  const priorityArea = priorityAreas.length === 0
    ? "general"
    : priorityAreas.length > 1
      ? "multiple"
      : priorityAreas[0];
  const priority = areaAdvice[priorityArea];
  latestResult = {
    score: total,
    level: result.level,
    priority: priorityAreas.length > 1
      ? `${priority.title}（${priorityAreas.map((area) => areaAdvice[area].title).join("、")}）`
      : priority.title
  };

  document.querySelector("#result-level").textContent = result.level;
  document.querySelector("#result-score").textContent = total;
  document.querySelector("#result-summary").textContent = result.summary;
  document.querySelector("#priority-title").textContent = latestResult.priority;
  document.querySelector("#priority-copy").textContent = priority.copy;
  const plan = actionPlans[priorityArea];
  document.querySelector("#plan-week-title").textContent = plan.week[0];
  document.querySelector("#plan-week-copy").textContent = plan.week[1];
  document.querySelector("#plan-month-title").textContent = plan.month[0];
  document.querySelector("#plan-month-copy").textContent = plan.month[1];
  document.querySelector("#plan-quarter-title").textContent = plan.quarter[0];
  document.querySelector("#plan-quarter-copy").textContent = plan.quarter[1];

  const optionList = document.querySelector("#option-list");
  optionList.innerHTML = "";
  options.forEach((option, index) => {
    const item = document.createElement("div");
    item.className = "option-item";
    item.innerHTML = `
      <span>${String(index + 1).padStart(2, "0")}</span>
      <div>
        <strong>${option.title}</strong>
        <small>${option.description}</small>
      </div>
    `;
    optionList.appendChild(item);
  });

  recordEvent("diagnosis_completed", latestResult);
  quizPanel.hidden = true;
  resultPanel.hidden = false;
  resultPanel.focus({ preventScroll: true });
  resultPanel.scrollIntoView({ behavior: "smooth", block: "start" });
}

function restartDiagnosis() {
  resultPanel.hidden = true;
  intro.hidden = false;
  answers = [];
  currentQuestion = 0;
  recordEvent("diagnosis_restarted");
  document.querySelector("#diagnosis").scrollIntoView({ behavior: "smooth", block: "start" });
}

document.querySelectorAll("[data-start]").forEach((button) => {
  button.addEventListener("click", startDiagnosis);
});

backButton.addEventListener("click", goBack);
document.querySelector("#restart-button").addEventListener("click", restartDiagnosis);

document.querySelector("[data-action='self']").addEventListener("click", () => {
  recordEvent("print_selected");
  window.print();
});

const consultationDialog = document.querySelector("#consultation-dialog");
const generatedNote = document.querySelector("#generated-note");
const consultationOutput = document.querySelector("#consultation-output");
const copyNoteButton = document.querySelector("#copy-note");
const sendNoteLink = document.querySelector("#send-note");
const contactStatus = document.querySelector("#contact-status");
let consultationIntent = "question";

document.querySelectorAll("[data-consultation]").forEach((button) => {
  button.addEventListener("click", () => {
    consultationIntent = button.dataset.consultation;
    generatedNote.hidden = true;
    copyNoteButton.hidden = true;
    sendNoteLink.hidden = true;
    consultationDialog.showModal();
    recordEvent("consultation_memo_opened", { intent: consultationIntent });
  });
});

document.querySelector("#dialog-close").addEventListener("click", () => {
  consultationDialog.close();
});

consultationDialog.addEventListener("click", (event) => {
  if (event.target === consultationDialog) {
    consultationDialog.close();
  }
});

function buildConsultationNote() {
  const concern = document.querySelector("#concern-field").value;
  const timing = document.querySelector("#timing-field").value;
  const question = document.querySelector("#question-field").value.trim();
  const protectedItems = Array.from(
    document.querySelectorAll("input[name='protect']:checked")
  ).map((input) => input.value);
  const resultText = latestResult
    ? `社長依存度：${latestResult.level}（${latestResult.score}/20）\n優先領域：${latestResult.priority}`
    : "診断結果：未記載";
  const requestType = consultationIntent === "meeting"
    ? "オンラインで選択肢を整理したい"
    : "まず質問への回答を受け取りたい";

  return [
    "【社長不在90日診断からの相談】",
    "",
    resultText,
    `現在の悩み：${concern}`,
    `守りたいもの：${protectedItems.length ? protectedItems.join("、") : "まだ決めていない"}`,
    `検討時期：${timing}`,
    `希望：${requestType}`,
    `質問：${question || "まず進め方を知りたい"}`,
    "",
    "会社名や電話番号を開示せず、まず一般的な回答を希望します。"
  ].join("\n");
}

document.querySelector("#generate-note").addEventListener("click", () => {
  const note = buildConsultationNote();
  const email = window.SITE_CONFIG?.contactEmail || "";
  consultationOutput.value = note;
  generatedNote.hidden = false;
  copyNoteButton.hidden = false;

  if (email) {
    const subject = "社長不在90日診断からの相談";
    sendNoteLink.dataset.mailto = `mailto:${email}?subject=${encodeURIComponent(subject)}`;
    sendNoteLink.hidden = false;
    contactStatus.textContent = "ボタンを押すと相談文をコピーしてメールソフトを開きます。本文欄へ貼り付け、内容を確認して送信してください。";
  } else {
    sendNoteLink.hidden = true;
    contactStatus.textContent = "受付先の設定前です。相談文をコピーして保管できます。";
  }

  recordEvent("consultation_memo_generated", {
    intent: consultationIntent,
    emailConfigured: Boolean(email)
  });
});

copyNoteButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(consultationOutput.value);
    copyNoteButton.textContent = "コピーしました";
    recordEvent("consultation_memo_copied", { intent: consultationIntent });
  } catch {
    consultationOutput.focus();
    consultationOutput.select();
    copyNoteButton.textContent = "文章を選択しました";
  }
});

sendNoteLink.addEventListener("click", async () => {
  const mailto = sendNoteLink.dataset.mailto;
  if (!mailto) {
    return;
  }

  try {
    await navigator.clipboard.writeText(consultationOutput.value);
  } catch {
    consultationOutput.focus();
    consultationOutput.select();
  }

  recordEvent("consultation_email_selected", { intent: consultationIntent });
  window.location.href = mailto;
});

const questionField = document.querySelector("#question-field");
const questionCounter = document.querySelector("#question-counter");
questionField.addEventListener("input", () => {
  questionCounter.textContent = `${questionField.value.length} / 200文字`;
});

initializeOperator();
initializeConsent();
initializeCampaignMessage();
recordEvent("page_view");
