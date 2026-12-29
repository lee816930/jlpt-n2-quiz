(function () {
  "use strict";

  const TOTAL_PER_SESSION = 5;
  const questionList = document.getElementById("questionList");
  const resultArea = document.getElementById("resultArea");
  const finishBar = document.getElementById("finishBar");
  const finishBtn = document.getElementById("finishBtn");
  const progressBar = document.getElementById("progressBar");
  const progressText = document.getElementById("progressText");
  const scoreText = document.getElementById("scoreText");
  const progressFill = document.getElementById("progressFill");

  let session = [];
  let states = [];

  function shuffle(array) {
    const a = array.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function startSession() {
    // 難易度を自動で混ぜる：易2・中2・難1を抽選し、表示順もシャッフル
    const byLevel = { 1: [], 2: [], 3: [] };
    QUESTIONS.forEach((q) => byLevel[q.level].push(q));
    const plan = [1, 1, 2, 2, 3];
    session = shuffle(plan.map((lv) => shuffle(byLevel[lv])[0]));
    states = session.map(() => ({ selected: null, answered: false, order: [], answerPos: 1 }));
    resultArea.hidden = true;
    resultArea.innerHTML = "";
    questionList.hidden = false;
    finishBar.hidden = false;
    progressBar.hidden = false;
    renderAll();
  }

  function renderAll() {
    questionList.innerHTML = session.map((q, i) => renderCard(q, i)).join("");
    updateProgress();
  }

  function renderCard(q, i) {
    const st = states[i];
    // 正解の位置を毎回シャッフル（問題ごとに独立）
    st.order = shuffle([0, 1, 2, 3]);
    st.answerPos = st.order.indexOf(q.answer - 1) + 1;

    const optionsHtml = st.order.map((orig, pos) => `
      <button class="option" type="button" data-q="${i}" data-index="${pos}" aria-label="問題${i + 1} 選択肢 ${pos + 1}">
        <span class="option-num">${pos + 1}</span>
        <span class="option-body">
          <span class="sentence">${q.options[orig].text}</span>
          <span class="option-translation">訳：${q.options[orig].translation}</span>
          <span class="option-detail"><ruby>詳解<rt>しょうかい</rt></ruby>：${q.details[orig]}</span>
        </span>
      </button>
    `).join("");

    return `
      <article class="card q-card" id="q-card-${i}">
        <div class="q-card-head">
          <p class="q-heading">問題 ${i + 1}<span class="status" id="status-${i}">未回答</span></p>
          <p class="q-instruction">次の語の使い方として最もよいものを、1・2・3・4から一つ選びなさい。</p>
        </div>
        <div class="word-box">
          <div class="word-title"><ruby>${q.word}<rt>${q.kana}</rt></ruby></div>
          <div class="word-meaning" id="meaning-${i}" hidden>意味：${q.meaning}</div>
        </div>
        <div class="options">${optionsHtml}</div>
        <div class="feedback-slot" id="feedback-${i}"></div>
        <div class="actions">
          <button class="btn btn-primary submit-btn" type="button" data-q="${i}" disabled>送信する</button>
        </div>
      </article>
    `;
  }

  questionList.addEventListener("click", (event) => {
    const opt = event.target.closest(".option");
    if (opt) selectOption(Number(opt.dataset.q), Number(opt.dataset.index));
    const sub = event.target.closest(".submit-btn");
    if (sub) submitAnswer(Number(sub.dataset.q));
  });

  function selectOption(qIndex, optIndex) {
    const st = states[qIndex];
    if (st.answered) return;
    st.selected = optIndex;
    const card = document.getElementById(`q-card-${qIndex}`);
    card.querySelectorAll(".option").forEach((btn, i) => {
      btn.classList.toggle("selected", i === optIndex);
    });
    card.querySelector(".submit-btn").disabled = false;
  }

  function submitAnswer(qIndex) {
    const st = states[qIndex];
    if (st.answered || st.selected === null) return;
    st.answered = true;

    const q = session[qIndex];
    const isCorrect = st.selected + 1 === st.answerPos;
    if (!isCorrect && window.JLPTMistakes) {
      window.JLPTMistakes.add({
        key: `mondai6:${q.id}:${st.answerPos}`,
        module: "mondai6",
        word: q.word, kana: q.kana, meaning: q.meaning,
        selectedPos: st.selected + 1, answerPos: st.answerPos,
        explanation: q.explanation
      });
    }
    const card = document.getElementById(`q-card-${qIndex}`);
    document.getElementById(`meaning-${qIndex}`).hidden = false;

    card.querySelectorAll(".option").forEach((btn, i) => {
      btn.disabled = true;
      btn.classList.remove("selected");
      if (i + 1 === st.answerPos) btn.classList.add("correct");
      else if (i === st.selected) btn.classList.add("wrong");
    });
    card.classList.add("show-answers");

    const status = document.getElementById(`status-${qIndex}`);
    status.textContent = isCorrect ? "正解" : "不正解";
    status.className = `status ${isCorrect ? "ok" : "ng"}`;

    document.getElementById(`feedback-${qIndex}`).innerHTML = `
      <div class="result-banner ${isCorrect ? "ok" : "ng"}">
        ${isCorrect ? "正解" : "不正解"}　正解：${st.answerPos}　あなたの回答：${st.selected + 1}
      </div>
      <div class="answer-line">正しい文：<strong>${q.options[st.answerPos - 1].text}</strong></div>
      <div class="explanation"><h3><ruby>解説<rt>かいせつ</rt></ruby></h3><p>${q.explanation}</p></div>
    `;
    card.querySelector(".actions").innerHTML = "";

    updateProgress();
    if (states.every((s) => s.answered)) {
      finishBtn.textContent = "すべて回答しました — 結果発表を見る";
    }
  }

  function updateProgress() {
    const answered = states.filter((s) => s.answered).length;
    const correct = states.filter((s, i) => s.answered && s.selected + 1 === s.answerPos).length;
    progressText.textContent = `回答済み ${answered} / ${TOTAL_PER_SESSION} 問`;
    scoreText.textContent = `正解 ${correct} 問`;
    progressFill.style.width = `${(answered / TOTAL_PER_SESSION) * 100}%`;
  }

  finishBtn.addEventListener("click", renderResult);

  function renderResult() {
    const correct = states.filter((s, i) => s.answered && s.selected + 1 === s.answerPos).length;
    const unanswered = states.filter((s) => !s.answered).length;
    const perfect = correct === TOTAL_PER_SESSION;
    const comment = perfect
      ? "全問正解！素晴らしいです。"
      : correct >= 3
        ? "よくできました。間違えた語も確認しておきましょう。"
        : "復習して、もう一度挑戦してみましょう。";

    const review = states.map((s, i) => {
      const q = session[i];
      if (!s.answered) return `<li>問題${i + 1}. ${q.word}（未回答・正解は${s.answerPos}）</li>`;
      if (s.selected + 1 === s.answerPos) return "";
      return `<li>問題${i + 1}. ${q.word}（あなた：${s.selected + 1}・正解：${s.answerPos}）</li>`;
    }).filter(Boolean);

    const reviewHtml = review.length
      ? `<div class="mistake-list"><h3>確認しましょう</h3><ul>${review.join("")}</ul></div>`
      : "";
    const unannounced = unanswered
      ? `<p class="result-comment">未回答：${unanswered} 問</p>`
      : "";

    questionList.hidden = true;
    finishBar.hidden = true;
    progressBar.hidden = true;
    resultArea.hidden = false;
    resultArea.innerHTML = `
      <div class="result-screen">
        <h2>結果発表</h2>
        <div class="score-circle">
          <span class="score-num">${correct} / ${TOTAL_PER_SESSION}</span>
          <span class="score-label">正解数</span>
        </div>
        <p class="result-comment">${comment}</p>
        ${unannounced}
        ${reviewHtml}
        <div class="actions">
          <button class="btn btn-primary" type="button" id="retryBtn">もう一度挑戦</button>
        </div>
      </div>
    `;
    document.getElementById("retryBtn").addEventListener("click", startSession);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  window.Mondai6 = { start: startSession };
  startSession();
})();
