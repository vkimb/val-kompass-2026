'use strict';

// ===== PARTY DATA =====
const PARTIES = {
  S:  { name: 'S',  fullName: 'Socialdemokraterna',     color: '#E8112d', desc: 'Хочет укрепить систему соцзащиты, ограничить частную прибыль в медицине и школах. Занял более жёсткую позицию по миграции.' },
  M:  { name: 'M',  fullName: 'Moderaterna',             color: '#52BDEC', desc: 'Выступает за снижение налогов, поддержку бизнеса, ужесточение наказаний и расширение атомной энергетики.' },
  SD: { name: 'SD', fullName: 'Sverigedemokraterna',     color: '#F7D117', textColor: '#333', desc: 'Настаивает на нулевой асилмиграции, жёстких мерах против банд и требует официального вхождения в правительство.' },
  C:  { name: 'C',  fullName: 'Centerpartiet',           color: '#009933', desc: 'Либеральная аграрная партия: свободная торговля, децентрализация и амбициозные климатные цели до 2040 года.' },
  V:  { name: 'V',  fullName: 'Vänsterpartiet',          color: '#AF0000', desc: 'Хочет запретить прибыль в социальных услугах, значительно поднять минимальные зарплаты и вложить средства в зелёный переход.' },
  KD: { name: 'KD', fullName: 'Kristdemokraterna',       color: '#231977', desc: 'Акцент на свободе выбора для семей, христианской этике, рыночной экономике и жёстком правопорядке.' },
  L:  { name: 'L',  fullName: 'Liberalerna',             color: '#006AB3', desc: 'Защищает свободу личности, глубокую интеграцию в ЕС, свободный рынок и один из наиболее зелёных бюджетных приоритетов.' },
  MP: { name: 'MP', fullName: 'Miljöpartiet de gröna',   color: '#53B02B', desc: 'Климат и природа — главный приоритет. Сочетает экологическую повестку с социальной справедливостью и поддержкой ЕС.' }
};

// ===== QUESTIONS =====
// scores: each party's position, scale -2 to +2
// level: which vote level this question is most relevant to
// For scoring, national questions get 2x weight for riksdag, etc.
const QUESTIONS = [
  {
    id: 1,
    text: 'Швеция должна принимать меньше беженцев и соискателей убежища',
    category: 'Миграция',
    level: 'national',
    levelLabel: '🏛 Риксдаг',
    scores: { S: -1, M: 0, SD: 2, C: -1, V: -2, KD: 0, L: -1, MP: -2 }
  },
  {
    id: 2,
    text: 'Налоги следует снизить, даже если это означает сокращение ресурсов для социальной сферы',
    category: 'Экономика',
    level: 'national',
    levelLabel: '🏛 Риксдаг',
    scores: { S: -2, M: 2, SD: 0, C: 1, V: -2, KD: 1, L: 1, MP: -1 }
  },
  {
    id: 3,
    text: 'Климатические цели должны иметь приоритет перед краткосрочным экономическим ростом',
    category: 'Климат и среда',
    level: 'national',
    levelLabel: '🏛 Риксдаг',
    scores: { S: 0, M: -1, SD: -2, C: 1, V: 2, KD: -1, L: 1, MP: 2 }
  },
  {
    id: 4,
    text: 'Швеция должна строить больше атомных электростанций для обеспечения энергетической безопасности',
    category: 'Энергетика',
    level: 'national',
    levelLabel: '🏛 Риксдаг',
    scores: { S: 0, M: 2, SD: 2, C: 0, V: -1, KD: 1, L: 1, MP: -2 }
  },
  {
    id: 5,
    text: 'Наказания за бандитские и тяжкие преступления необходимо значительно ужесточить',
    category: 'Закон и порядок',
    level: 'national',
    levelLabel: '🏛 Риксдаг',
    scores: { S: 0, M: 2, SD: 2, C: 0, V: -1, KD: 2, L: 1, MP: -1 }
  },
  {
    id: 6,
    text: 'Швеция должна играть активную и ведущую роль в НАТО',
    category: 'Оборона и безопасность',
    level: 'national',
    levelLabel: '🏛 Риксдаг',
    scores: { S: 0, M: 2, SD: 1, C: 1, V: -2, KD: 1, L: 2, MP: -1 }
  },
  {
    id: 7,
    text: 'Швеция должна углублять сотрудничество и интеграцию в рамках ЕС',
    category: 'Политика ЕС',
    level: 'national',
    levelLabel: '🏛 Риксдаг',
    scores: { S: 1, M: 1, SD: -2, C: 2, V: 0, KD: 0, L: 2, MP: 2 }
  },
  {
    id: 8,
    text: 'Систему социальных пособий следует ужесточить, чтобы стимулировать людей к работе',
    category: 'Соцзащита',
    level: 'national',
    levelLabel: '🏛 Риксдаг',
    scores: { S: -1, M: 2, SD: 1, C: 1, V: -2, KD: 1, L: 1, MP: -1 }
  },
  {
    id: 9,
    text: 'Государство должно активно сокращать экономическое неравенство между богатыми и бедными',
    category: 'Экономика',
    level: 'national',
    levelLabel: '🏛 Риксдаг',
    scores: { S: 2, M: -1, SD: 0, C: 1, V: 2, KD: 0, L: 0, MP: 2 }
  },
  {
    id: 10,
    text: 'Наиболее эффективный способ борьбы с преступностью — профилактические социальные меры',
    category: 'Закон и порядок',
    level: 'national',
    levelLabel: '🏛 Риксдаг',
    scores: { S: 2, M: -1, SD: -2, C: 1, V: 2, KD: 0, L: 1, MP: 2 }
  },
  {
    id: 11,
    text: 'Трудовое законодательство надо реформировать, чтобы упростить найм и увольнение сотрудников',
    category: 'Рынок труда',
    level: 'national',
    levelLabel: '🏛 Риксдаг',
    scores: { S: -2, M: 2, SD: 0, C: 1, V: -2, KD: 0, L: 2, MP: -1 }
  },
  {
    id: 12,
    text: 'Охрана природы должна быть усилена, даже если это негативно скажется на лесной и горнодобывающей промышленности',
    category: 'Климат и среда',
    level: 'national',
    levelLabel: '🏛 Риксдаг',
    scores: { S: 0, M: -1, SD: -2, C: 1, V: 2, KD: -1, L: 1, MP: 2 }
  },
  // ---- REGIONAL questions ----
  {
    id: 13,
    text: 'Частным компаниям следует разрешить управлять больницами и поликлиниками с целью извлечения прибыли',
    category: 'Здравоохранение',
    level: 'regional',
    levelLabel: '🏥 Регион',
    scores: { S: -1, M: 2, SD: 0, C: 1, V: -2, KD: 1, L: 2, MP: -1 }
  },
  {
    id: 14,
    text: 'Очереди в медицине надо сокращать за счёт финансирования государственной медицины, а не частных альтернатив',
    category: 'Здравоохранение',
    level: 'regional',
    levelLabel: '🏥 Регион',
    scores: { S: 2, M: -1, SD: 0, C: 0, V: 2, KD: -1, L: -1, MP: 1 }
  },
  {
    id: 15,
    text: 'Регион должен значительно развить общественный транспорт и снизить зависимость от автомобилей',
    category: 'Региональный транспорт',
    level: 'regional',
    levelLabel: '🏥 Регион',
    scores: { S: 1, M: 0, SD: -1, C: 1, V: 2, KD: 0, L: 1, MP: 2 }
  },
  // ---- MUNICIPAL questions ----
  {
    id: 16,
    text: 'Частным школам и детсадам должно быть запрещено выплачивать прибыль владельцам',
    category: 'Образование',
    level: 'municipal',
    levelLabel: '🏙 Коммуна',
    scores: { S: 2, M: -2, SD: 0, C: -1, V: 2, KD: -1, L: -2, MP: 1 }
  },
  {
    id: 17,
    text: 'Коммуна должна активно строить больше арендного жилья по доступным ценам',
    category: 'Жильё',
    level: 'municipal',
    levelLabel: '🏙 Коммуна',
    scores: { S: 2, M: -1, SD: 1, C: 0, V: 2, KD: 0, L: -1, MP: 1 }
  },
  {
    id: 18,
    text: 'Регулирование арендной платы следует отменить и позволить рынку определять цены на жильё',
    category: 'Жильё',
    level: 'municipal',
    levelLabel: '🏙 Коммуна',
    scores: { S: -1, M: 2, SD: -1, C: 1, V: -2, KD: 0, L: 2, MP: -1 }
  },
  {
    id: 19,
    text: 'Родители должны иметь полную свободу выбора формы детского ухода, включая домашних нянь и пособие по уходу за ребёнком',
    category: 'Детский уход',
    level: 'municipal',
    levelLabel: '🏙 Коммуна',
    scores: { S: -1, M: 1, SD: 0, C: 2, V: -1, KD: 2, L: 1, MP: 0 }
  },
  {
    id: 20,
    text: 'Новое строительство в городах должно иметь приоритет перед сохранением зелёных зон',
    category: 'Градостроительство',
    level: 'municipal',
    levelLabel: '🏙 Коммуна',
    scores: { S: 0, M: 2, SD: 0, C: 1, V: -1, KD: 0, L: 1, MP: -2 }
  }
];

// Weight multipliers for scoring by level
const WEIGHTS = {
  riksdag: { national: 2, regional: 1, municipal: 1 },
  region:  { national: 1, regional: 3, municipal: 1 },
  kommun:  { national: 1, regional: 1, municipal: 3 }
};

// ===== APP STATE =====
const state = {
  current: 0,
  answers: new Array(QUESTIONS.length).fill(null)
};

// ===== SCORING =====
function computeScores(level) {
  const weights = WEIGHTS[level];
  const result = {};

  Object.keys(PARTIES).forEach(p => {
    let weightedSum = 0;
    let totalWeight = 0;

    QUESTIONS.forEach((q, i) => {
      const w = weights[q.level] || 1;
      const userAns = state.answers[i];
      if (userAns === null) return; // skip unanswered

      const partyPos = q.scores[p];
      const distance = Math.abs(userAns - partyPos);
      const match = (4 - distance) / 4; // 0.0 … 1.0

      weightedSum += match * w;
      totalWeight += w;
    });

    result[p] = totalWeight > 0 ? Math.round((weightedSum / totalWeight) * 100) : 0;
  });

  return result;
}

// ===== RENDER RESULTS =====
function renderResults(containerId, scores) {
  const container = document.getElementById(containerId);
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);

  container.innerHTML = sorted.map(([key, pct], idx) => {
    const p = PARTIES[key];
    const barColor = p.color;
    const textCol = p.textColor || 'white';
    return `
      <div class="party-result ${idx === 0 ? 'rank-1' : ''}">
        <div class="party-row">
          <div class="party-abbr" style="background:${barColor};color:${textCol}">${p.name}</div>
          <div class="party-name-wrap">
            <div class="party-name">${p.name}</div>
            <div class="party-fullname">${p.fullName}</div>
          </div>
          <div class="party-pct" style="color:${barColor}">${pct}%</div>
        </div>
        <div class="bar-track">
          <div class="bar-fill" style="width:0%;background:${barColor}" data-pct="${pct}"></div>
        </div>
        ${idx < 3 ? `<div class="party-desc">${p.desc}</div>` : ''}
      </div>
    `;
  }).join('');

  // Animate bars after paint
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      container.querySelectorAll('.bar-fill').forEach(bar => {
        bar.style.width = bar.dataset.pct + '%';
      });
    });
  });
}

// ===== TAB SWITCHING =====
function showTab(tabName) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));

  const clickedTab = [...document.querySelectorAll('.tab')].find(t =>
    t.getAttribute('onclick').includes(tabName)
  );
  if (clickedTab) clickedTab.classList.add('active');

  const content = document.getElementById('tab-' + tabName);
  if (content) content.classList.add('active');
}

// ===== QUIZ NAVIGATION =====
function updateQuestion() {
  const q = QUESTIONS[state.current];

  document.getElementById('q-current').textContent = state.current + 1;
  document.getElementById('q-total').textContent = QUESTIONS.length;
  document.getElementById('q-category').textContent = q.category;
  document.getElementById('q-level').textContent = q.levelLabel;
  document.getElementById('q-text').textContent = q.text;

  const fill = ((state.current) / QUESTIONS.length) * 100;
  document.getElementById('progress-fill').style.width = fill + '%';

  // Update answer button selection
  document.querySelectorAll('.answer-btn').forEach(btn => {
    btn.classList.remove('selected');
    if (state.answers[state.current] !== null &&
        parseInt(btn.dataset.value) === state.answers[state.current]) {
      btn.classList.add('selected');
    }
  });

  document.getElementById('btn-prev').disabled = state.current === 0;
}

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo(0, 0);
}

// ===== PUBLIC API =====
const App = {
  start() {
    state.current = 0;
    state.answers.fill(null);
    showScreen('screen-quiz');
    updateQuestion();
  },

  answer(value) {
    state.answers[state.current] = value;
    document.querySelectorAll('.answer-btn').forEach(btn => {
      btn.classList.toggle('selected', parseInt(btn.dataset.value) === value);
    });

    // Auto-advance after brief delay
    setTimeout(() => {
      if (state.current < QUESTIONS.length - 1) {
        state.current++;
        updateQuestion();
      } else {
        App.showResults();
      }
    }, 340);
  },

  prev() {
    if (state.current > 0) {
      state.current--;
      updateQuestion();
    }
  },

  skip() {
    state.answers[state.current] = null;
    if (state.current < QUESTIONS.length - 1) {
      state.current++;
      updateQuestion();
    } else {
      App.showResults();
    }
  },

  showResults() {
    showScreen('screen-results');
    const rScores = computeScores('riksdag');
    const regScores = computeScores('region');
    const komScores = computeScores('kommun');

    renderResults('results-riksdag', rScores);
    renderResults('results-region', regScores);
    renderResults('results-kommun', komScores);
  },

  showTab,

  restart() {
    state.current = 0;
    state.answers.fill(null);
    showScreen('screen-welcome');
  }
};

// Expose globally
window.App = App;
