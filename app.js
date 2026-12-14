// TET-1 (2027) સ્માર્ટ રેન્ડમ 50 MCQ પ્રેક્ટિસ એપ

const SUBJECTS = [
  { id: "balvikas", title: "બાળ વિકાસ અને શૈક્ષણિક શાસ્ત્ર", icon: "🧠", desc: "GCERT D.El.Ed. + સમાવેશી શિક્ષણ + અધ્યયન" },
  { id: "gujarati", title: "ગુજરાતી ભાષા અને પદ્ધતિ", icon: "📖", desc: "અર્થગ્રહણ, વ્યાકરણ અને ભાષા પદ્ધતિશાસ્ત્ર" },
  { id: "english", title: "અંગ્રેજી ભાષા અને પદ્ધતિ", icon: "🔤", desc: "Teaching of English, Comprehension & Grammar" },
  { id: "maths", title: "ગણિત અને ગણિત પદ્ધતિ", icon: "📐", desc: "ધો. ૧–૫ આનંદદાયી ગણિત / ગણિત ગમ્મત + પદ્ધતિ" },
  { id: "evs", title: "પર્યાવરણ, GK અને વર્તમાન પ્રવાહો", icon: "🌿", desc: "ધો. ૩–૫ આસપાસ + NEP-2020 + શિક્ષણ યોજનાઓ" }
];

const APP_SETS = window.TET1_SETS || [];
const QUESTIONS_PER_TEST = 50;

const state = {
  subject: null,
  setId: null,
  questions: [],
  currentIndex: 0,
  answers: {}
};

const el = {
  backBtn: document.getElementById("backBtn"),
  headerTitle: document.getElementById("headerTitle"),
  headerSub: document.getElementById("headerSub"),
  themeToggle: document.getElementById("themeToggle"),
  homeScreen: document.getElementById("homeScreen"),
  setsScreen: document.getElementById("setsScreen"),
  quizScreen: document.getElementById("quizScreen"),
  resultScreen: document.getElementById("resultScreen"),
  subjectGrid: document.getElementById("subjectGrid"),
  setsList: document.getElementById("setsList"),
  progressText: document.getElementById("progressText"),
  liveScore: document.getElementById("liveScore"),
  progressBar: document.getElementById("progressBar"),
  passageBox: document.getElementById("passageBox"),
  questionText: document.getElementById("questionText"),
  optionsContainer: document.getElementById("optionsContainer"),
  explanationBox: document.getElementById("explanationBox"),
  explanationText: document.getElementById("explanationText"),
  prevBtn: document.getElementById("prevBtn"),
  nextBtn: document.getElementById("nextBtn"),
  resultEmoji: document.getElementById("resultEmoji"),
  resultTitle: document.getElementById("resultTitle"),
  finalScoreText: document.getElementById("finalScoreText"),
  accuracyText: document.getElementById("accuracyText"),
  statRight: document.getElementById("statRight"),
  statWrong: document.getElementById("statWrong"),
  statSkip: document.getElementById("statSkip"),
  retryBtn: document.getElementById("retryBtn"),
  homeBtn: document.getElementById("homeBtn"),
  wrongSection: document.getElementById("wrongSection"),
  wrongList: document.getElementById("wrongList")
};

// વિષયના બધા પ્રશ્નો એક પૂલમાં ભેગા કરે
function getSubjectPool(subjectId) {
  const pool = [];
  APP_SETS.filter(st => st.subject === subjectId).forEach((st, sIdx) => {
    if (Array.isArray(st.questions)) {
      st.questions.forEach((q, qIdx) => {
        pool.push({ ...q, _uid: `${st.id || sIdx}_${qIdx}` });
      });
    }
  });
  return pool;
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getSeenIds(subjectId) {
  try {
    return JSON.parse(localStorage.getItem(`seen_${subjectId}`) || "[]");
  } catch (e) {
    return [];
  }
}

// રિપીટ ન થાય તે રીતે 50 રેન્ડમ પ્રશ્નો પસંદ કરે
function pickRandomQuestions(subjectId, pool, count = QUESTIONS_PER_TEST) {
  const seenIds = getSeenIds(subjectId);
  const seenSet = new Set(seenIds);
  const unseen = pool.filter(q => !seenSet.has(q._uid));
  const limit = Math.min(count, pool.length);

  let selected = [];
  if (unseen.length >= limit) {
    selected = shuffleArray(unseen).slice(0, limit);
    localStorage.setItem(`seen_${subjectId}`, JSON.stringify([...seenIds, ...selected.map(q => q._uid)]));
  } else {
    selected = shuffleArray(unseen);
    const chosenSet = new Set(selected.map(q => q._uid));
    const need = limit - selected.length;
    const extra = shuffleArray(pool.filter(q => !chosenSet.has(q._uid))).slice(0, need);
    selected = shuffleArray([...selected, ...extra]);
    localStorage.setItem(`seen_${subjectId}`, JSON.stringify(extra.map(q => q._uid)));
  }
  return selected;
}

// થીમ ટોગલ
function initTheme() {
  const saved = localStorage.getItem("tet1_theme");
  if (saved === "dark" && document.body) {
    document.body.classList.add("dark");
    if (el.themeToggle) el.themeToggle.textContent = "☀️";
  }
}

if (el.themeToggle) {
  el.themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    localStorage.setItem("tet1_theme", isDark ? "dark" : "light");
    el.themeToggle.textContent = isDark ? "☀️" : "🌙";
  });
}

function showScreen(name) {
  [el.homeScreen, el.setsScreen, el.quizScreen, el.resultScreen].forEach(s => {
    if (s) s.classList.add("hidden");
  });

  if (el.headerSub) {
    el.headerSub.textContent = "";
    el.headerSub.classList.add("hidden");
  }

  if (name === "home") {
    if (el.homeScreen) el.homeScreen.classList.remove("hidden");
    if (el.backBtn) el.backBtn.classList.add("hidden");
    if (el.headerTitle) el.headerTitle.textContent = "TET 1 MOCK TEST";
  } else if (name === "sets") {
    if (el.setsScreen) el.setsScreen.classList.remove("hidden");
    if (el.backBtn) el.backBtn.classList.remove("hidden");
    if (el.headerTitle && state.subject) el.headerTitle.textContent = state.subject.title;
  } else if (name === "quiz") {
    if (el.quizScreen) el.quizScreen.classList.remove("hidden");
    if (el.backBtn) el.backBtn.classList.remove("hidden");
  } else if (name === "result") {
    if (el.resultScreen) el.resultScreen.classList.remove("hidden");
    if (el.backBtn) el.backBtn.classList.remove("hidden");
    if (el.headerTitle) el.headerTitle.textContent = "પરિણામ અને સમીક્ષા";
  }
}

if (el.backBtn) {
  el.backBtn.addEventListener("click", () => {
    if ((el.quizScreen && !el.quizScreen.classList.contains("hidden")) ||
        (el.resultScreen && !el.resultScreen.classList.contains("hidden"))) {
      openSubject(state.subject);
    } else if (el.setsScreen && !el.setsScreen.classList.contains("hidden")) {
      renderHome();
      showScreen("home");
    }
  });
}

function renderHome() {
  if (!el.subjectGrid) return;
  el.subjectGrid.innerHTML = "";
  SUBJECTS.forEach(sub => {
    const totalQs = getSubjectPool(sub.id).length;
    const card = document.createElement("div");
    card.className = "subject-card";
    card.innerHTML = `
      <div class="sub-left">
        <div class="sub-icon">${sub.icon}</div>
        <div>
          <div class="sub-title">${sub.title}</div>
          <div class="sub-meta">${sub.desc}</div>
          <div class="sub-meta"><strong>કુલ પ્રશ્ન બેંક: ${totalQs} MCQ</strong></div>
        </div>
      </div>
      <div>›</div>
    `;
    card.addEventListener("click", () => openSubject(sub));
    el.subjectGrid.appendChild(card);
  });
}

function openSubject(sub) {
  state.subject = sub;
  const pool = getSubjectPool(sub.id);
  if (!el.setsList) return;
  el.setsList.innerHTML = "";

  if (pool.length === 0) {
    el.setsList.innerHTML = `
      <div class="question-card">
        <p>આ વિષયના પ્રશ્નો હજુ ઉમેરવાના બાકી છે. ટૂંક સમયમાં ઉમેરાશે.</p>
      </div>
    `;
  } else {
    const seenIds = getSeenIds(sub.id);
    const seenSet = new Set(seenIds);
    const unseenCount = pool.filter(q => !seenSet.has(q._uid)).length;
    const testSize = Math.min(QUESTIONS_PER_TEST, pool.length);
    const best = localStorage.getItem(`best_${sub.id}`);

    const mainCard = document.createElement("div");
    mainCard.className = "set-card";
    mainCard.innerHTML = `
      <div>
        <div class="sub-title">🎲 નવો ${testSize} MCQ રેન્ડમ ટેસ્ટ</div>
        <div class="sub-meta">કુલ બેંક: ${pool.length} પ્રશ્નો • બાકી નવા પ્રશ્નો: ${unseenCount}</div>
        <div class="sub-meta">${best !== null ? `શ્રેષ્ઠ સ્કોર: ${best}/${testSize}` : "દર વખતે નવા ૫૦ પ્રશ્નો આવશે"}</div>
      </div>
      <div class="score-pill">શરૂ કરો</div>
    `;
    mainCard.addEventListener("click", () => startRandomTest(sub));
    el.setsList.appendChild(mainCard);

    if (seenIds.length > 0) {
      const resetCard = document.createElement("div");
      resetCard.className = "set-card";
      resetCard.innerHTML = `
        <div>
          <div class="sub-title">🔄 પ્રશ્ન ચક્ર રિસેટ કરો</div>
          <div class="sub-meta">તમે અત્યાર સુધી ${pool.length - unseenCount} / ${pool.length} પ્રશ્નો રમ્યા છે</div>
        </div>
        <div class="score-pill">રિસેટ</div>
      `;
      resetCard.addEventListener("click", () => {
        localStorage.removeItem(`seen_${sub.id}`);
        openSubject(sub);
      });
      el.setsList.appendChild(resetCard);
    }
  }
  showScreen("sets");
}

function startRandomTest(sub) {
  const pool = getSubjectPool(sub.id);
  if (pool.length === 0) return;

  state.setId = sub.id;
  state.questions = pickRandomQuestions(sub.id, pool, QUESTIONS_PER_TEST);
  state.currentIndex = 0;
  state.answers = {};
  if (el.headerTitle) el.headerTitle.textContent = `${sub.title}`;
  showScreen("quiz");
  renderQuestion();
}

function renderQuestion() {
  const q = state.questions[state.currentIndex];
  if (!q) return;
  const total = state.questions.length;
  const idx = state.currentIndex;

  if (el.progressText) el.progressText.textContent = `પ્રશ્ન ${idx + 1} / ${total}`;
  if (el.progressBar) el.progressBar.style.width = `${((idx + 1) / total) * 100}%`;

  let rightSoFar = 0;
  Object.entries(state.answers).forEach(([k, v]) => {
    if (state.questions[Number(k)] && state.questions[Number(k)].ans === v) rightSoFar++;
  });
  if (el.liveScore) el.liveScore.textContent = `સાચા: ${rightSoFar}`;

  if (el.passageBox) {
    if (q.passage) {
      el.passageBox.textContent = q.passage;
      el.passageBox.classList.remove("hidden");
    } else {
      el.passageBox.classList.add("hidden");
    }
  }

  if (el.questionText) el.questionText.textContent = `${idx + 1}. ${q.q}`;
  if (!el.optionsContainer) return;
  el.optionsContainer.innerHTML = "";

  const chosen = state.answers[idx];
  const hasAnswered = chosen !== undefined;
  const tags = ["A", "B", "C", "D"];

  q.opts.forEach((optText, oIdx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";

    if (hasAnswered) {
      btn.disabled = true;
      if (oIdx === q.ans) {
        btn.classList.add("correct");
      } else if (oIdx === chosen && chosen !== q.ans) {
        btn.classList.add("wrong");
      }
    }

    btn.innerHTML = `<span class="opt-tag">${tags[oIdx]}</span><span>${optText}</span>`;
    btn.addEventListener("click", () => {
      state.answers[idx] = oIdx;
      renderQuestion();
    });
    el.optionsContainer.appendChild(btn);
  });

  if (el.explanationBox && el.explanationText) {
    if (hasAnswered && q.exp) {
      el.explanationText.textContent = q.exp;
      el.explanationBox.classList.remove("hidden");
    } else {
      el.explanationBox.classList.add("hidden");
    }
  }

  if (el.prevBtn) el.prevBtn.disabled = idx === 0;
  if (el.nextBtn) el.nextBtn.textContent = idx === total - 1 ? "પરિણામ જુઓ ✓" : "આગળ →";
}

if (el.prevBtn) {
  el.prevBtn.addEventListener("click", () => {
    if (state.currentIndex > 0) {
      state.currentIndex--;
      renderQuestion();
    }
  });
}

if (el.nextBtn) {
  el.nextBtn.addEventListener("click", () => {
    if (state.currentIndex < state.questions.length - 1) {
      state.currentIndex++;
      renderQuestion();
    } else {
      showResult();
    }
  });
}

function showResult() {
  const total = state.questions.length;
  let right = 0, wrong = 0, skip = 0;
  const wrongItems = [];
  const tags = ["A", "B", "C", "D"];

  state.questions.forEach((q, i) => {
    const chosen = state.answers[i];
    if (chosen === undefined) {
      skip++;
    } else if (chosen === q.ans) {
      right++;
    } else {
      wrong++;
      wrongItems.push({ num: i + 1, q: q.q, chosen, ans: q.ans, opts: q.opts, exp: q.exp, tags });
    }
  });

  const prevBest = Number(localStorage.getItem(`best_${state.setId}`) || 0);
  if (right > prevBest) {
    localStorage.setItem(`best_${state.setId}`, String(right));
  }

  const pct = total > 0 ? Math.round((right / total) * 100) : 0;
  if (el.finalScoreText) el.finalScoreText.textContent = `${right} / ${total}`;
  if (el.accuracyText) el.accuracyText.textContent = `ચોકસાઈ: ${pct}%`;
  if (el.statRight) el.statRight.textContent = String(right);
  if (el.statWrong) el.statWrong.textContent = String(wrong);
  if (el.statSkip) el.statSkip.textContent = String(skip);

  if (el.resultEmoji && el.resultTitle) {
    if (pct >= 80) {
      el.resultEmoji.textContent = "🏆";
      el.resultTitle.textContent = "અદભુત પ્રદર્શન!";
    } else if (pct >= 60) {
      el.resultEmoji.textContent = "👍";
      el.resultTitle.textContent = "ખૂબ સારો પ્રયત્ન!";
    } else {
      el.resultEmoji.textContent = "📘";
      el.resultTitle.textContent = "રિવિઝનથી વધુ સારું થશે!";
    }
  }

  if (el.wrongSection && el.wrongList) {
    if (wrongItems.length > 0) {
      el.wrongSection.classList.remove("hidden");
      el.wrongList.innerHTML = wrongItems.map(item => `
        <div class="wrong-item">
          <div><strong>પ્ર. ${item.num}:</strong> ${item.q}</div>
          <div style="color: var(--red-text); margin-top: 4px;">તમારો જવાબ: (${item.tags[item.chosen]}) ${item.opts[item.chosen]}</div>
          <div style="color: var(--green-text);">સાચો જવાબ: (${item.tags[item.ans]}) ${item.opts[item.ans]}</div>
          ${item.exp ? `<div style="margin-top: 6px;"><strong>સમજૂતી:</strong> ${item.exp}</div>` : ""}
        </div>
      `).join("");
    } else {
      el.wrongSection.classList.add("hidden");
    }
  }

  showScreen("result");
}

if (el.retryBtn) {
  el.retryBtn.addEventListener("click", () => {
    if (state.subject) startRandomTest(state.subject);
  });
}

if (el.homeBtn) {
  el.homeBtn.addEventListener("click", () => {
    renderHome();
    showScreen("home");
  });
}

initTheme();
renderHome();
showScreen("home");