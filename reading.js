(function () {
  "use strict";

  const STORE_KEY = "jlpt_mistakes_v1";
  const USED_KEY = "r11_used_ids";
  const CAT_LABEL = { commentary: "評論・社會現象", essay: "隨筆・生活觀察", exposition: "說明文・科普文化", email: "商務郵件／公告" };
  const FOCUS_LABEL = { demonstrative: "指示代名詞", reason: "原因與理由", claim_example: "主張與舉例" };
  const POS_LABEL = { "名詞": "名詞", "動詞": "動詞", "形容詞": "形容詞", "副詞": "副詞", "慣用表現": "慣用表現" };

  const viewEl = document.getElementById("mondai11View");
  const tabsEl = document.getElementById("r11Tabs");
  const passageEl = document.getElementById("r11Passage");
  const questionsEl = document.getElementById("r11Questions");
  const feedbackEl = document.getElementById("r11Feedback");
  const warningEl = document.getElementById("r11Warning");
  const progressText = document.getElementById("r11ProgressText");
  const scoreText = document.getElementById("r11ScoreText");
  const progressFill = document.getElementById("r11ProgressFill");
  const furiganaBtn = document.getElementById("furiganaToggle");
  const articleToggleBtn = document.getElementById("articleToggle");
  const floatBtn = document.getElementById("r11Float");
  const submitBtn = document.getElementById("submitArticle");
  const prevBtn = document.getElementById("prevArticle");
  const nextBtn = document.getElementById("nextArticle");
  const mbList = document.getElementById("mbList");
  const mbFilters = document.getElementById("mbFilters");
  const mistakeCountEl = document.getElementById("mistakeCount");

  let sessionArticles = [];
  let sessionState = [];
  let activeTab = 0;
  let furiganaOn = true;
  let articleCollapsed = false;
  let reviewMode = false;
  let mbModule = "mondai11";
  let mbCategory = "all";
  let mbDate = "all";
  let mbCount = "all";

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  function daysAgo(n) {
    const d = new Date();
    d.setDate(d.getDate() - n);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  function loadMistakes() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY) || "[]"); }
    catch (_) { return []; }
  }
  function saveMistakes(list) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(list)); } catch (_) {}
    updateMistakeCount();
  }
  function updateMistakeCount() {
    if (mistakeCountEl) mistakeCountEl.textContent = String(loadMistakes().length);
  }
  function addMistake(entry) {
    const list = loadMistakes();
    const found = list.find((x) => x.key === entry.key);
    if (found) {
      found.count = (found.count || 1) + 1;
      found.lastDate = todayStr();
      found.selectedIndex = entry.selectedIndex;
      found.history = (found.history || []).concat({ date: found.lastDate, selectedIndex: entry.selectedIndex });
    } else {
      list.unshift(Object.assign({ count: 1, lastDate: todayStr(), history: [{ date: todayStr(), selectedIndex: entry.selectedIndex }] }, entry));
    }
    saveMistakes(list);
  }
  window.JLPTMistakes = { add: addMistake, load: loadMistakes, save: saveMistakes };

  function getUsed() {
    try { return JSON.parse(localStorage.getItem(USED_KEY) || "[]"); }
    catch (_) { return []; }
  }
  function saveUsed(ids) {
    try { localStorage.setItem(USED_KEY, JSON.stringify(ids)); } catch (_) {}
  }
  function pickFromPool(pool, used, needed) {
    let fresh = pool.filter((a) => !used.includes(a.id));
    if (fresh.length < needed) {
      fresh = pool.slice();
      used = used.filter((id) => !pool.some((a) => a.id === id));
    }
    const picked = shuffle(fresh).slice(0, needed);
    picked.forEach((a) => { if (!used.includes(a.id)) used.push(a.id); });
    return picked;
  }
  function pickArticles() {
    const nonEmail = N2_MONDAI11.filter((a) => a.category !== "email");
    const email = N2_MONDAI11.filter((a) => a.category === "email");
    const used = getUsed();
    const includeEmail = Math.random() < 0.5;
    const picked = includeEmail
      ? pickFromPool(nonEmail, used, 2).concat(pickFromPool(email, used, 1))
      : pickFromPool(nonEmail, used, 3);
    saveUsed(used);
    return shuffle(picked);
  }

  function startReadingSession(article) {
    reviewMode = !!article;
    sessionArticles = article ? [article] : pickArticles();
    sessionState = sessionArticles.map(() => ({ answers: [null, null, null], submitted: false, results: [false, false, false] }));
    activeTab = 0;
    articleCollapsed = false;
    warningEl.hidden = true;
    feedbackEl.innerHTML = "";
    renderAll();
  }

  function renderAll() {
    renderTabs();
    renderProgress();
    renderActive();
    renderFeedback();
    updateNavButtons();
    updateFloat();
  }
  function renderProgress() {
    const submitted = sessionState.filter((s) => s.submitted).length;
    const answeredQ = sessionState.reduce((n, s) => n + (s.submitted ? 3 : s.answers.filter((x) => x !== null).length), 0);
    const correct = sessionState.reduce((n, s) => n + (s.submitted ? s.results.filter(Boolean).length : 0), 0);
    progressText.textContent = `送出 ${submitted} / ${sessionArticles.length} 篇　作答 ${answeredQ} / ${sessionArticles.length * 3} 題`;
    scoreText.textContent = `正解 ${correct} / ${sessionArticles.length * 3} 題（仅計已送出）`;
    progressFill.style.width = `${(submitted / sessionArticles.length) * 100}%`;
  }
  function renderTabs() {
    tabsEl.style.gridTemplateColumns = `repeat(${sessionArticles.length}, minmax(0, 1fr))`;
    tabsEl.innerHTML = sessionArticles.map((a, i) => {
      const st = sessionState[i];
      let status = "未作答";
      let cls = "";
      if (st.submitted) {
        const ok = st.results.filter(Boolean).length;
        status = `已送出 ${ok} / 3 對`;
        cls = ok === 3 ? "done-ok" : "done-ng";
      } else {
        const filled = st.answers.filter((x) => x !== null).length;
        if (filled > 0) status = `填寫中 ${filled} / 3`;
      }
      return `<button class="r11-tab ${i === activeTab ? "active" : ""}" type="button" data-tab="${i}">
        <span class="tab-name">${reviewMode ? "複習文章" : `第 ${i + 1} 篇`}</span>
        <span class="tab-status ${cls}">${status}</span>
      </button>`;
    }).join("");
  }
  function renderActive() {
    const a = sessionArticles[activeTab];
    const st = sessionState[activeTab];
    passageEl.classList.toggle("collapsed", articleCollapsed);
    passageEl.innerHTML = `
      <div class="r11-passage-head">
        <span class="r11-cat ${a.category === "email" ? "email" : ""}">${CAT_LABEL[a.category]}</span>
        <span class="r11-passage-title">${a.title}</span>
      </div>
      <div class="passage-body">${a.passageHtml}</div>
    `;
    questionsEl.innerHTML = a.questions.map((q, qi) => renderQuestion(q, qi, st)).join("");
    articleToggleBtn.textContent = articleCollapsed ? "展開文章" : "收合文章";
    floatBtn.textContent = articleCollapsed ? "看文章" : "去答題";
    prevBtn.disabled = activeTab === 0;
    nextBtn.disabled = activeTab === sessionArticles.length - 1;
  }
  function renderQuestion(q, qi, st) {
    const chosen = st.answers[qi];
    const opts = q.options.map((opt, oi) => {
      let cls = "";
      if (st.submitted) {
        if (oi === q.answerIndex) cls = "correct";
        else if (oi === chosen) cls = "wrong";
      } else if (oi === chosen) cls = "selected";
      return `<button class="r11-option ${cls}" type="button" data-q="${qi}" data-opt="${oi}" ${st.submitted ? "disabled" : ""}>
        <span class="r11-opt-num">${oi + 1}</span>
        <span class="r11-opt-text">${opt}</span>
      </button>`;
    }).join("");
    return `<article class="r11-q" id="r11-q-${qi}">
      <p class="r11-q-head">問 ${qi + 1}<span class="r11-q-focus">${FOCUS_LABEL[q.focusType] || "內容理解"}</span></p>
      <p class="r11-q-text">${q.questionHtml}</p>
      <div class="r11-options">${opts}</div>
      ${st.submitted ? `<div class="r11-expl"><h4>解析</h4><p>${q.explanationZh}</p></div>` : ""}
    </article>`;
  }
  function renderFeedback() {
    const a = sessionArticles[activeTab];
    const st = sessionState[activeTab];
    if (!st.submitted) { feedbackEl.innerHTML = ""; return; }
    const correct = st.results.filter(Boolean).length;
    const noteRows = a.vocabNotes.map((v) => `
      <div class="vocab-card">
        <div><span class="vc-word"><ruby>${v.word}<rt>${v.reading}</rt></ruby></span></div>
        <span class="vc-pos">${POS_LABEL[v.pos] || v.pos}</span>
        <div class="vc-meaning">${v.meaning}</div>
        <div class="vc-note">${v.note}</div>
      </div>`).join("");
    feedbackEl.innerHTML = `
      <div class="r11-result-banner">本篇成績：${correct} / 3 題正解${correct === 3 ? "　全對！" : ""}</div>
      <details class="r11-details">
        <summary>文章完整中文翻譯</summary>
        <div class="r11-details-body">${a.translationZh}</div>
      </details>
      <details class="r11-details">
        <summary>重點單字與慣用語（${a.vocabNotes.length} 項）</summary>
        <div class="vocab-grid">${noteRows}</div>
      </details>
    `;
  }
  function updateNavButtons() {
    submitBtn.textContent = sessionState[activeTab].submitted ? "本篇已送出" : "送出本篇答案";
  }
  function updateFloat() {
    if (window.innerWidth <= 960 && viewEl && !viewEl.hidden) floatBtn.hidden = false;
    else floatBtn.hidden = true;
  }

  function selectOption(qi, oi) {
    const st = sessionState[activeTab];
    if (st.submitted) return;
    st.answers[qi] = oi;
    const card = document.getElementById(`r11-q-${qi}`);
    if (!card) return;
    card.querySelectorAll(".r11-option").forEach((btn, i) => {
      btn.classList.toggle("selected", i === oi);
    });
    warningEl.hidden = true;
    renderTabs();
    renderProgress();
  }
  function submitArticle() {
    const st = sessionState[activeTab];
    if (st.submitted) return;
    const missing = st.answers.map((x, i) => (x === null ? i + 1 : null)).filter((x) => x !== null);
    if (missing.length) {
      warningEl.textContent = `尚有未作答題目：第 ${missing.join("、")} 題，請全部填答後再送出。`;
      warningEl.hidden = false;
      warningEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
      return;
    }
    warningEl.hidden = true;
    const a = sessionArticles[activeTab];
    st.results = a.questions.map((q, qi) => st.answers[qi] === q.answerIndex);
    st.submitted = true;
    a.questions.forEach((q, qi) => {
      if (!st.results[qi]) {
        addMistake({
          key: `r11:${a.id}:${q.qId}`,
          module: "mondai11", articleId: a.id, category: a.category, title: a.title,
          qId: q.qId, questionHtml: q.questionHtml, options: q.options,
          answerIndex: q.answerIndex, selectedIndex: st.answers[qi],
          explanationZh: q.explanationZh, passageHtml: a.passageHtml,
          translationZh: a.translationZh, vocabNotes: a.vocabNotes
        });
      }
    });
    renderAll();
    const allDone = sessionState.every((s) => s.submitted);
    if (allDone && reviewMode && sessionState[0].results.every(Boolean)) {
      const ok = window.confirm("複習篇已全對！是否從錯題本移除這篇文章的錯題記錄？");
      if (ok) {
        saveMistakes(loadMistakes().filter((m) => !(m.module === "mondai11" && m.articleId === a.id)));
        renderMistakeBook();
      }
    }
    feedbackEl.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function switchTab(i) {
    if (i < 0 || i >= sessionArticles.length) return;
    activeTab = i;
    warningEl.hidden = true;
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  viewEl.addEventListener("click", (e) => {
    const opt = e.target.closest(".r11-option");
    if (opt) { selectOption(Number(opt.dataset.q), Number(opt.dataset.opt)); return; }
    const tab = e.target.closest(".r11-tab");
    if (tab) { switchTab(Number(tab.dataset.tab)); return; }
  });
  furiganaBtn.addEventListener("click", () => {
    furiganaOn = !furiganaOn;
    viewEl.classList.toggle("furigana-on", furiganaOn);
    viewEl.classList.toggle("furigana-off", !furiganaOn);
    furiganaBtn.textContent = furiganaOn ? "隱藏振假名" : "顯示振假名";
    furiganaBtn.classList.toggle("on", furiganaOn);
  });
  articleToggleBtn.addEventListener("click", () => {
    articleCollapsed = !articleCollapsed;
    renderActive();
    if (!articleCollapsed && window.innerWidth <= 960) passageEl.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  floatBtn.addEventListener("click", () => {
    if (articleCollapsed) {
      articleCollapsed = false;
      renderActive();
      passageEl.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      questionsEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
  submitBtn.addEventListener("click", submitArticle);
  prevBtn.addEventListener("click", () => switchTab(activeTab - 1));
  nextBtn.addEventListener("click", () => switchTab(activeTab + 1));
  document.getElementById("newSessionBtn").addEventListener("click", () => startReadingSession());
  window.addEventListener("resize", updateFloat);

  /* ===== Mistake book ===== */
  function renderMistakeFilters() {
    const tabs = [
      ["mondai11", "讀解 問題11"],
      ["mondai6", "文字語彙 問題6"],
      ["all", "全部"]
    ];
    mbFilters.innerHTML = `
      ${tabs.map(([k, label]) => `<button class="mb-tab ${mbModule === k ? "active" : ""}" type="button" data-mbmodule="${k}">${label}</button>`).join("")}
      ${mbModule === "mondai11" ? `
        <select class="mb-select" id="mbCat" aria-label="文章類型">
          <option value="all">全部類型</option>
          ${Object.keys(CAT_LABEL).map((k) => `<option value="${k}" ${mbCategory === k ? "selected" : ""}>${CAT_LABEL[k]}</option>`).join("")}
        </select>
        <select class="mb-select" id="mbDate" aria-label="日期">
          <option value="all">全部日期</option>
          <option value="today" ${mbDate === "today" ? "selected" : ""}>今天</option>
          <option value="week" ${mbDate === "week" ? "selected" : ""}>近 7 天</option>
          <option value="older" ${mbDate === "older" ? "selected" : ""}>更早</option>
        </select>
        <select class="mb-select" id="mbCount" aria-label="錯誤次數">
          <option value="all">全部次數</option>
          <option value="1" ${mbCount === "1" ? "selected" : ""}>錯 1 次</option>
          <option value="2+" ${mbCount === "2+" ? "selected" : ""}>錯 2 次以上</option>
        </select>` : ""}
      <button class="mb-btn-danger" type="button" id="mbClear">清空錯題本</button>
    `;
  }
  function renderMistakeBook() {
    renderMistakeFilters();
    updateMistakeCount();
    let list = loadMistakes().filter((m) => mbModule === "all" || m.module === mbModule);
    if (mbModule === "mondai11") {
      const today = todayStr(), week = daysAgo(6);
      list = list.filter((m) =>
        (mbCategory === "all" || m.category === mbCategory) &&
        (mbDate === "all" || (mbDate === "today" && m.lastDate === today) ||
          (mbDate === "week" && m.lastDate >= week && m.lastDate <= today) ||
          (mbDate === "older" && m.lastDate < week)) &&
        (mbCount === "all" || (mbCount === "1" && m.count === 1) || (mbCount === "2+" && m.count >= 2))
      );
    }
    if (!list.length) {
      mbList.innerHTML = `<div class="mb-empty">目前沒有符合條件的錯題。</div>`;
      return;
    }
    mbList.innerHTML = list.map((m) => {
      if (m.module === "mondai6") {
        return `<article class="mb-card">
          <div class="mb-card-head"><span class="r11-cat">文字語彙 問題6</span><span class="mb-meta">錯 ${m.count} 次・${m.lastDate}</span></div>
          <h3>${m.kana ? `<ruby>${m.word}<rt>${m.kana}</rt></ruby>` : m.word}</h3>
          <div class="mb-answer-row"><span class="mb-wrong">你的答案：${m.selectedPos}</span><span class="mb-right">正解：${m.answerPos}</span></div>
          <div class="mb-expl">${m.explanation || ""}</div>
          <div class="mb-actions"><button class="mb-btn-danger" type="button" data-remove="${encodeURIComponent(m.key)}">移除此題</button></div>
        </article>`;
      }
      const vocabRows = (m.vocabNotes || []).map((v) =>
        `<div class="vocab-card"><div><span class="vc-word"><ruby>${v.word}<rt>${v.reading}</rt></ruby></span></div>
         <span class="vc-pos">${POS_LABEL[v.pos] || v.pos}</span><div class="vc-meaning">${v.meaning}</div>
         <div class="vc-note">${v.note}</div></div>`).join("");
      return `<article class="mb-card">
        <div class="mb-card-head">
          <span class="r11-cat ${m.category === "email" ? "email" : ""}">${CAT_LABEL[m.category] || m.category}</span>
          <span class="mb-meta">${m.title}・錯 ${m.count} 次・${m.lastDate}</span>
        </div>
        <h3>${m.questionHtml}</h3>
        <div class="mb-answer-row">
          <span class="mb-wrong">你的答案：${m.options[m.selectedIndex]}</span>
        </div>
        <div class="mb-answer-row"><span class="mb-right">正解：${m.options[m.answerIndex]}</span></div>
        <div class="mb-expl">${m.explanationZh}</div>
        <div class="mb-actions">
          <button class="btn btn-primary" type="button" data-retry="${m.articleId}">重新作答該篇</button>
          <button class="mb-btn-danger" type="button" data-remove="${encodeURIComponent(m.key)}">移除此題</button>
        </div>
        <details class="r11-details mb-details"><summary>回看原文（含標記）</summary><div class="r11-details-body">${m.passageHtml}</div></details>
        <details class="r11-details mb-details"><summary>文章中文翻譯</summary><div class="r11-details-body">${m.translationZh}</div></details>
        <details class="r11-details mb-details"><summary>單字注釋</summary><div class="vocab-grid">${vocabRows}</div></details>
      </article>`;
    }).join("");
  }
  mbFilters.addEventListener("click", (e) => {
    const tab = e.target.closest("[data-mbmodule]");
    if (tab) { mbModule = tab.dataset.mbmodule; renderMistakeBook(); return; }
    if (e.target.id === "mbClear") {
      if (window.confirm("確定清空整個錯題本？此動作無法復原。")) {
        saveMistakes([]);
        renderMistakeBook();
      }
    }
  });
  mbFilters.addEventListener("change", (e) => {
    if (e.target.id === "mbCat") mbCategory = e.target.value;
    if (e.target.id === "mbDate") mbDate = e.target.value;
    if (e.target.id === "mbCount") mbCount = e.target.value;
    renderMistakeBook();
  });
  mbList.addEventListener("click", (e) => {
    const rem = e.target.closest("[data-remove]");
    if (rem) {
      const key = decodeURIComponent(rem.dataset.remove);
      saveMistakes(loadMistakes().filter((m) => m.key !== key));
      renderMistakeBook();
      return;
    }
    const retry = e.target.closest("[data-retry]");
    if (retry) {
      const article = N2_MONDAI11.find((a) => a.id === Number(retry.dataset.retry));
      if (article) {
        showView("mondai11");
        startReadingSession(article);
      }
    }
  });

  /* ===== View switching ===== */
  const views = ["home", "mondai6", "mondai11", "mistakes"];
  function showView(name) {
    views.forEach((v) => {
      const el = document.getElementById(v + "View");
      if (el) el.hidden = v !== name;
    });
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === name);
    });
    if (name === "mistakes") renderMistakeBook();
    if (name === "mondai11") updateFloat();
    else floatBtn.hidden = true;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  window.JLPTViews = { show: showView };
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => showView(btn.dataset.view));
  });
  document.querySelectorAll("[data-go]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.go;
      showView(target);
      if (target === "mondai6" && window.Mondai6) window.Mondai6.start();
      if (target === "mondai11") startReadingSession();
    });
  });

  updateMistakeCount();
  startReadingSession();
})();
