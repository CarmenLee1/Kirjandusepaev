const quizItems = [
  {
    type: "question",
    id: 1,
    text: "Millal tähistatakse eesti kirjanduse päeva?",
    options: ["14. märtsil", "24. veebruaril", "30. jaanuaril", "1. septembril"],
    majority: 2,
    majorityCount: 28,
    correct: 2,
    counts: [0, 1, 28, 0]
  },
  {
    type: "question",
    id: 2,
    text: "Mis aastast alates tähistatakse eesti kirjanduse päeva?",
    options: ["2020", "2023", "2025", "2017"],
    majority: 3,
    majorityCount: 12,
    correct: 1,
    counts: [8, 8, 1, 12]
  },
  {
    type: "question",
    id: 3,
    text: "Mis kirjaniku sünnipäevaga kooskõlas tähistatakse eesti kirjanduse päeva?",
    options: ["Anton Hansen Tammsaare", "Jaan Kross", "Oskar Luts", "Eduard Vilde"],
    majority: 0,
    majorityCount: 18,
    correct: 0,
    counts: [18, 3, 2, 6]
  },
  {
    type: "question",
    id: 4,
    text: "Mis on Anton Hansen Tammsaare tuntuim teos?",
    options: ["„Põrgupõhja uus Vanapagan“", "„Kõrboja peremees“", "„Tõde ja õigus“", "„Ma armastasin sakslast“"],
    majority: 2,
    majorityCount: 27,
    correct: 2,
    counts: [0, 1, 27, 1]
  },
  {
    type: "question",
    id: 5,
    text: "Mitu osa on romaanil „Tõde ja õigus“?",
    options: ["3", "5", "4", "6"],
    majority: 1,
    majorityCount: 20,
    correct: 1,
    counts: [1, 20, 4, 4]
  },
  {
    type: "question",
    id: 6,
    text: "Millesse suri Anton Hansen Tammsaare?",
    options: ["Südamerabandusse", "Kopsupõletikku", "Grippi", "Tuberkuloosi"],
    majority: 3,
    majorityCount: 24,
    correct: 0,
    counts: [3, 1, 0, 24]
  },
  {
    type: "question",
    id: 7,
    text: "Kes on teose „Kevade“ autor?",
    options: ["Oskar Luts", "Eduard Vilde", "Jaan Kross", "Karl Ristikivi"],
    majority: 0,
    majorityCount: 25,
    correct: 0,
    counts: [25, 2, 2, 0]
  },
  {
    type: "question",
    id: 8,
    text: "Kes kirjutas novelli „Rehepapp ehk November“?",
    options: ["Jaan Kross", "Oskar Luts", "August Gailit", "Andrus Kivirähk"],
    majority: 3,
    majorityCount: 23,
    correct: 3,
    counts: [3, 1, 1, 23]
  },
  {
    type: "question",
    id: 9,
    text: "Kes kuulus Noor-Eesti liikumisse?",
    options: ["Juhan Smuul", "Gustav Suits", "Oskar Luts", "Andrus Kivirähk"],
    majority: 1,
    majorityCount: 24,
    correct: 1,
    counts: [2, 24, 2, 0]
  },
  {
    type: "question",
    id: 10,
    text: "Millist teost ei ole Eduard Vilde kirjutanud?",
    options: ["„Mees, kes teadis ussisõnu“", "„Mäeküla piimamees“", "„Mahtra sõda“", "„Raudsed käed“"],
    majority: 0,
    majorityCount: 15,
    correct: 0,
    counts: [15, 3, 1, 9]
  },
  {
    type: "info",
    id: 11,
    text: "„Mees, kes teadis ussisõnu“ on Andrus Kivirähke teos."
  },
  {
    type: "question",
    id: 12,
    text: "Mis sajandil toimus teose „Mahtra sõda“ tegevus?",
    options: ["18. sajand", "20. sajandi lõpp", "19. sajand", "21. sajand"],
    majority: 0,
    majorityCount: 16,
    correct: 2,
    counts: [16, 0, 12, 0]
  },
  {
    type: "question",
    id: 13,
    text: "Kes kirjutas „Toomas Nipernaadi“?",
    options: ["Mats Traat", "Eduard Vilde", "Jaan Kross", "August Gailit"],
    majority: 3,
    majorityCount: 23,
    correct: 3,
    counts: [0, 3, 2, 23]
  },
  {
    type: "question",
    id: 14,
    text: "Millises vormis kirjutas Juhan Liiv peamiselt?",
    options: ["Proosa", "Luule", "Draama", "Ulme"],
    majority: 0,
    majorityCount: 16,
    correct: 1,
    counts: [16, 7, 4, 1]
  },
  {
    type: "question",
    id: 15,
    text: "Kas Lydia Koidula täispiknimi on Lydia Koidula?",
    options: ["Tõene", "Väär"],
    majority: 1,
    majorityCount: 26,
    correct: 1,
    counts: [2, 26]
  },
  {
    type: "info",
    id: 16,
    text: "Lydia Koidula täispiknimi on Lydia Emilie Florentine Jannsen."
  },
  {
    type: "question",
    id: 17,
    text: "Kes on „Kuidas elad, Ann?“ autor?",
    options: ["Marie Under", "Silja Kerge", "Aidi Vallik", "Leelo Tungal"],
    majority: 2,
    majorityCount: 11,
    correct: 2,
    counts: [9, 1, 11, 7]
  },
  {
    type: "question",
    id: 18,
    text: "Kes on pildil?",
    options: ["Leelo Tungal", "Aino Pervik", "Helga Nõu", "Heljo Mänd"],
    majority: 0,
    majorityCount: 20,
    correct: 0,
    counts: [20, 7, 0, 1]
  },
  {
    type: "question",
    id: 19,
    text: "„Eesti rahva ennemuistsed jutud“ pani kirja Friedrich Reinhold Kreutzwald.",
    options: ["Tõene", "Väär"],
    majority: 0,
    majorityCount: 28,
    correct: 0,
    counts: [28, 0]
  },
  {
    type: "question",
    id: 20,
    text: "Kristjan Jaak Peterson sündis...",
    options: ["21. aprillil 1800. aastal", "14. augustil 1901. aastal", "14. märtsil 1801. aastal", "8. augustil 1892. aastal"],
    majority: 2,
    majorityCount: 14,
    correct: 2,
    counts: [3, 4, 14, 7]
  },
  {
    type: "question",
    id: 21,
    text: "Kirjanduse põhiligid on lüürika, eepika ja ...",
    options: ["luule", "proosa", "tragöödia", "draama"],
    majority: 1,
    majorityCount: 14,
    correct: 3,
    counts: [3, 14, 3, 8]
  }
];

const form = document.getElementById("quizForm");
const results = document.getElementById("results");
const questionCountEl = document.getElementById("questionCount");
const infoCountEl = document.getElementById("infoCount");

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function createQr() {
  const currentUrl = window.location.href;
  const qrUrl =
    "https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=" +
    encodeURIComponent(currentUrl);

  const qrImage = document.getElementById("qrImage");
  if (qrImage) {
    qrImage.src = qrUrl;
  }
}

function renderQuiz() {
  form.innerHTML = "";

  let visibleQuestionNumber = 0;
  const questionCount = quizItems.filter(item => item.type === "question").length;
  const infoCount = quizItems.filter(item => item.type === "info").length;

  if (questionCountEl) questionCountEl.textContent = questionCount;
  if (infoCountEl) infoCountEl.textContent = infoCount;

  quizItems.forEach((item) => {
    if (item.type === "info") {
      const infoCard = document.createElement("section");
      infoCard.className = "card info-card";
      infoCard.innerHTML = `
        <div class="qid">Lisainfo</div>
        <div class="line">${escapeHtml(item.text || "")}</div>
      `;
      form.appendChild(infoCard);
      return;
    }

    visibleQuestionNumber += 1;
    const section = document.createElement("section");
    section.className = "card";

    const optionsHtml = item.options.map((option, index) => {
      const id = q${item.id}_${index};
      return `
        <label class="option" for="${id}">
          <input type="radio" name="q${item.id}" id="${id}" value="${index}">
          ${escapeHtml(option)}
        </label>
      `;
    }).join("");

    section.innerHTML = `
      <div class="qhead">
        <div class="qid">Küsimus ${visibleQuestionNumber}</div>
        <p class="qtext">${escapeHtml(item.text)}</p>
        <div class="meta">Vali üks vastus</div>
      </div>
      <div class="options">${optionsHtml}</div>
    `;

    form.appendChild(section);
  });
}

function checkAnswers() {
  let answered = 0;
  let correctAnswers = 0;
  let sameAsMajority = 0;
  let detailsHtml = "";

  quizItems.forEach((item) => {
    if (item.type !== "question") return;

    const chosen = document.querySelector(input[name="q${item.id}"]:checked);
    if (!chosen) return;

    answered += 1;

    const selectedIndex = Number(chosen.value);
    const selectedText = item.options[selectedIndex];
    const correctText = item.options[item.correct];
    const majorityText = item.options[item.majority];
    const selectedCount = Array.isArray(item.counts) ? (item.counts[selectedIndex] ?? 0) : 0;
    const correctCount = Array.isArray(item.counts) ? (item.counts[item.correct] ?? 0) : 0;
    const majorityCount = item.majorityCount ?? 0;

    const isCorrect = selectedIndex === item.correct;
    const matchesMajority = selectedIndex === item.majority;

    if (isCorrect) correctAnswers += 1;
    if (matchesMajority) sameAsMajority += 1;

    detailsHtml += `
      <article class="result-card">
        <div><strong>${escapeHtml(item.text)}</strong></div>
        <div class="badges">
          <span class="badge ${isCorrect ? "ok" : "no"}">${isCorrect ? "Õige" : "Vale"}</span>
          <span class="badge ${matchesMajority ? "ok" : "warn"}">${matchesMajority ? "Sama mis enamus" : "Erines enamusest"}</span>
        </div>
        <div class="line">Sinu vastus: <strong>${escapeHtml(selectedText)}</strong></div>
        <div class="line">Samamoodi vastas: <strong>${selectedCount}</strong> gümnasisti</div>
        <div class="line">Õige vastus: <strong>${escapeHtml(correctText)}</strong></div>
        <div class="line">Õiget vastust valis: <strong>${correctCount}</strong> gümnasisti</div>
        <div class="line">Enamus vastas: <strong>${escapeHtml(majorityText)}</strong> (${majorityCount} gümnasisti)</div>
      </article>
    `;
  });

  const totalQuestions = quizItems.filter(item => item.type === "question").length;
  const unanswered = totalQuestions - answered;

  results.classList.remove("hidden");
  results.innerHTML = `
    <section class="scorebox">
      <div>Vastatud küsimusi: <strong>${answered} / ${totalQuestions}</strong></div>
      <div class="bigscore">Õigeid vastuseid: ${correctAnswers} / ${answered || 0}</div>
      <div class="bigscore">Enamusega sama: ${sameAsMajority} / ${answered || 0}</div>
      <div class="foot">${unanswered > 0 ? Vastamata jäi ${unanswered} küsimust. : "Kõik küsimused on vastatud."}</div>
    </section>
    ${detailsHtml}
  `;

  results.scrollIntoView({ behavior: "smooth", block: "start" });
}

function resetQuiz() {
  document.querySelectorAll('input[type="radio"]').forEach((input) => {
    input.checked = false;
  });

  results.classList.add("hidden");
  results.innerHTML = "";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.getElementById("checkBtn").addEventListener("click", checkAnswers);
document.getElementById("resetBtn").addEventListener("click", resetQuiz);

renderQuiz();
createQr();