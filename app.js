// TET-1 (2027) વિષયવાર 50-50 MCQ પ્રેક્ટિસ એપ - મુખ્ય લોજિક

const SUBJECTS = [
  { id: "balvikas", title: "બાળ વિકાસ અને શૈક્ષણિક શાસ્ત્ર", icon: "🧠", desc: "GCERT D.El.Ed. + સમાવેશી શિક્ષણ + અધ્યયન" },
  { id: "gujarati", title: "ગુજરાતી ભાષા અને પદ્ધતિ", icon: "📖", desc: "અર્થગ્રહણ, વ્યાકરણ અને ભાષા પદ્ધતિશાસ્ત્ર" },
  { id: "english", title: "અંગ્રેજી ભાષા અને પદ્ધતિ", icon: "🔤", desc: "Teaching of English, Comprehension & Grammar" },
  { id: "maths", title: "ગણિત અને ગણિત પદ્ધતિ", icon: "📐", desc: "ધો. ૧–૫ આનંદદાયી ગણિત / ગણિત ગમ્મત + પદ્ધતિ" },
  { id: "evs", title: "પર્યાવરણ, GK અને વર્તમાન પ્રવાહો", icon: "🌿", desc: "ધો. ૩–૫ આસપાસ + NEP-2020 + શિક્ષણ યોજનાઓ" }
];

const APP_SETS = window.TET1_SETS || [];

const state = {
  subject: null,
  setId: null,
  questions: [],
  currentIndex: 0,
  answers: {} // index -> chosenOptionIndex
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

  if (name === "home") {
    if (el.homeScreen) el.homeScreen.classList.remove("hidden");
    if (el.backBtn) el.backBtn.classList.add("hidden");
    if (el.headerTitle) el.headerTitle.textContent = "TET 1 MOCK TEST";
    if (el.headerSub) {
      el.headerSub.textContent = "";
      el.headerSub.classList.add("hidden");
    }
  } else if (name === "sets") {
    if (el.setsScreen) el.setsScreen.classList.remove("hidden");
    if (el.backBtn) el.backBtn.classList.remove("hidden");
    if (el.headerTitle && state.subject) el.headerTitle.textContent = state.subject.title;
    if (el.headerSub) {
      el.headerSub.textContent = "";
      el.headerSub.classList.add("hidden");
    }
  } else if (name === "quiz") {
    if (el.quizScreen) el.quizScreen.classList.remove("hidden");
    if (el.backBtn) el.backBtn.classList.remove("hidden");
    if (el.headerSub) {
      el.headerSub.textContent = "";
      el.headerSub.classList.add("hidden");
    }
  } else if (name === "result") {
    if (el.resultScreen) el.resultScreen.classList.remove("hidden");
    if (el.backBtn) el.backBtn.classList.remove("hidden");
    if (el.headerTitle) el.headerTitle.textContent = "પરિણામ અને સમીક્ષા";
    if (el.headerSub) {
      el.headerSub.textContent = "";
      el.headerSub.classList.add("hidden");
    }
  }
}

if (el.backBtn) {
  el.backBtn.addEventListener("click", () => {
    if ((el.quizScreen && !el.quizScreen.classList.contains("hidden")) ||
        (el.resultScreen && !el.resultScreen.classList.contains("hidden"))) {
      showScreen("sets");
    } else if (el.setsScreen && !el.setsScreen.classList.contains("hidden")) {
      showScreen("home");
    }
  });
}

function renderHome() {
  if (!el.subjectGrid) return;
  el.subjectGrid.innerHTML = "";
  SUBJECTS.forEach(sub => {
    const countSets = APP_SETS.filter(st => st.subject === sub.id).length;
    const card = document.createElement("div");
    card.className = "subject-card";
    card.innerHTML = `
      <div class="sub-left">
        <div class="sub-icon">${sub.icon}</div>
        <div>
          <div class="sub-title">${sub.title}</div>
          <div class="sub-meta">${sub.desc}</div>
          <div class="sub-meta"><strong>ઉપલબ્ધ સેટ: ${countSets}</strong></div>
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
  const sets = APP_SETS.filter(st => st.subject === sub.id);
  if (!el.setsList) return;
  el.setsList.innerHTML = "";

  if (sets.length === 0) {
    el.setsList.innerHTML = `
      <div class="question-card">
        <p>આ વિષયના ૫૦ પ્રશ્નોનો સેટ હજુ ઉમેરવાનો બાકી છે. ટૂંક સમયમાં નવો સેટ ઉમેરી શકાશે.</p>
      </div>
    `;
  } else {
    sets.forEach(st => {
      const best = localStorage.getItem(`best_${st.id}`);
      const card = document.createElement("div");
      card.className = "set-card";
      card.innerHTML = `
        <div>
          <div class="sub-title">${st.setName}</div>
          <div class="sub-meta">કુલ પ્રશ્નો: ${st.questions.length} ${best !== null ? `• શ્રેષ્ઠ સ્કોર: ${best}/${st.questions.length}` : "• હજુ રમ્યા નથી"}</div>
        </div>
        <div class="score-pill">શરૂ કરો</div>
      `;
      card.addEventListener("click", () => startSet(st));
      el.setsList.appendChild(card);
    });
  }
  showScreen("sets");
}

function startSet(st) {
  if (!st || !Array.isArray(st.questions) || st.questions.length === 0) return;
  state.setId = st.id;
  state.questions = st.questions;
  state.currentIndex = 0;
  state.answers = {};
  if (el.headerTitle) el.headerTitle.textContent = st.setName;
  if (el.headerSub) {
    el.headerSub.textContent = "";
    el.headerSub.classList.add("hidden");
  }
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
    state.currentIndex = 0;
    state.answers = {};
    showScreen("quiz");
    renderQuestion();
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