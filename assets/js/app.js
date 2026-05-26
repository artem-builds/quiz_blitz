// Quiz Blitz — main JS file
// Coordinates screen switching, theme, setup screen, and event bindings.

const THEME_KEY = 'quiz_blitz_theme';
const BEST_SCORE_PREFIX = 'quiz_blitz_best_';
const LAST_CHOICE_KEY = 'quiz_blitz_last_choice';

// Difficulty presets: questions count + seconds per question.
const DIFFICULTIES = {
  easy:   { id: 'easy',   name: 'Easy',   questions: 10, timePerQuestion: 20 },
  medium: { id: 'medium', name: 'Medium', questions: 15, timePerQuestion: 15 },
  hard:   { id: 'hard',   name: 'Hard',   questions: 20, timePerQuestion: 10 }
};

// Map screen -> where Back button should go.
const BACK_TARGETS = {
  'screen-setup': 'screen-home',
  'screen-game': 'screen-setup',
  'screen-results': 'screen-home'
};

// === RUNTIME STATE ===
let currentScreen = 'screen-home';
let selectedCategory = null;
let selectedDifficulty = null;
let game = null;

const ANSWER_PAUSE_MS = 100;

// Quiz-themed emojis scattered behind the content. Positions are
// deterministic (seeded) so they don't reshuffle on every page load.
const BACKGROUND_EMOJIS = ['🧠', '📚', '❓', '🎯', '📝', '💡', '🏆', '⏱️', '🎓', '⭐', '🤔', '✏️'];
const BACKGROUND_GRID_COLS = 8;
const BACKGROUND_GRID_ROWS = 8;
const BACKGROUND_SEED = 60;

// === SHUFFLE HELPERS ===

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function prepareQuestion(question) {
  const correctAnswer = question.options[question.correct];
  const shuffledOptions = shuffleArray(question.options);
  return {
    ...question,
    options: shuffledOptions,
    correct: shuffledOptions.indexOf(correctAnswer)
  };
}

function prepareQuiz(categoryId, count) {
  const category = QUIZ_DATA[categoryId];
  if (!category) {
    console.warn(`Unknown category: ${categoryId}`);
    return [];
  }
  return shuffleArray(category.questions)
    .slice(0, count)
    .map(prepareQuestion);
}

// === SCORE STORAGE ===

function bestScoreKey(categoryId, difficultyId) {
  return `${BEST_SCORE_PREFIX}${categoryId}_${difficultyId}`;
}

function getBestScore(categoryId, difficultyId) {
  return Storage.get(bestScoreKey(categoryId, difficultyId), null);
}

function setBestScore(categoryId, difficultyId, score) {
  Storage.set(bestScoreKey(categoryId, difficultyId), score);
}

// === SCREEN NAVIGATION ===

function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(screenId);
  if (!target) {
    console.warn(`Screen "${screenId}" not found`);
    return;
  }
  target.classList.add('active');
  currentScreen = screenId;
  updateBackButton();
}

function updateBackButton() {
  const btn = document.getElementById('btn-back');
  if (!btn) return;
  btn.hidden = !BACK_TARGETS[currentScreen];
}

function handleBackClick() {
  const target = BACK_TARGETS[currentScreen];
  if (!target) return;

  // Confirm interruption when leaving the game in progress.
  if (currentScreen === 'screen-game') {
    if (!confirm('Quit the current game? Your progress will be lost.')) return;
    stopGame();
  }

  showScreen(target);
}

// === BACKGROUND DECORATION ===

// Mulberry32: small, deterministic 32-bit PRNG. Same seed → same sequence.
function createSeededRandom(seed) {
  let state = seed >>> 0;
  return function () {
    state = (state + 0x6D2B79F5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function generateBackgroundEmojis() {
  const container = document.getElementById('bg-emojis');
  if (!container) return;

  container.innerHTML = '';
  const rng = createSeededRandom(BACKGROUND_SEED);

  const cellW = 100 / BACKGROUND_GRID_COLS;
  const cellH = 100 / BACKGROUND_GRID_ROWS;
  const jitterRange = 0.7; // 0 = perfect grid, 1 = full cell wander

  for (let row = 0; row < BACKGROUND_GRID_ROWS; row++) {
    for (let col = 0; col < BACKGROUND_GRID_COLS; col++) {
      const span = document.createElement('span');
      span.className = 'bg-emoji';
      span.textContent = BACKGROUND_EMOJIS[Math.floor(rng() * BACKGROUND_EMOJIS.length)];

      // Jitter inside the cell, leaving a margin around the edges so adjacent
      // cells don't visually clump together.
      const jitterX = (rng() * jitterRange) + (1 - jitterRange) / 2;
      const jitterY = (rng() * jitterRange) + (1 - jitterRange) / 2;
      const left = col * cellW + jitterX * cellW;
      const top = row * cellH + jitterY * cellH;

      const rotation = (rng() - 0.5) * 60; // -30 .. +30 deg
      const scale = 0.7 + rng() * 0.8;     // 0.7 .. 1.5
      const multiplier = (0.6 + rng() * 0.8).toFixed(2);

      span.style.left = `${left}%`;
      span.style.top = `${top}%`;
      span.style.transform = `rotate(${rotation}deg) scale(${scale})`;
      span.style.setProperty('--multiplier', multiplier);

      container.appendChild(span);
    }
  }
}

// === THEME ===

function applyTheme(theme) {
  const isDark = theme === 'dark';
  document.body.classList.toggle('dark', isDark);
  const toggle = document.getElementById('theme-toggle');
  if (toggle) {
    toggle.textContent = isDark ? '☀️' : '🌙';
  }
}

function toggleTheme() {
  const current = Storage.get(THEME_KEY, 'light');
  const next = current === 'light' ? 'dark' : 'light';
  Storage.set(THEME_KEY, next);
  applyTheme(next);
}

// === SETUP SCREEN ===

function renderCategories() {
  const grid = document.getElementById('category-grid');
  grid.innerHTML = '';

  for (const cat of Object.values(QUIZ_DATA)) {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'card card-category';
    card.dataset.categoryId = cat.id;
    if (selectedCategory === cat.id) card.classList.add('selected');

    card.innerHTML = `
      <span class="emoji">${cat.emoji}</span>
      <span class="name">${cat.name}</span>
    `;

    card.addEventListener('click', () => {
      selectedCategory = cat.id;
      renderCategories();
      renderDifficulties();
      updateStartButton();
    });

    grid.appendChild(card);
  }
}

function renderDifficulties() {
  const stack = document.getElementById('difficulty-stack');
  stack.innerHTML = '';

  for (const diff of Object.values(DIFFICULTIES)) {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'card card-difficulty';
    card.dataset.difficultyId = diff.id;
    if (selectedDifficulty === diff.id) card.classList.add('selected');

    const recordValue = selectedCategory
      ? getBestScore(selectedCategory, diff.id)
      : null;
    const recordHtml = recordValue !== null
      ? `<strong>${recordValue}/${diff.questions}</strong>Record`
      : `<strong>—</strong>No record`;

    card.innerHTML = `
      <div class="left">
        <span class="name">${diff.name}</span>
        <span class="meta">${diff.questions} questions · ${diff.timePerQuestion}s each</span>
      </div>
      <div class="record">${recordHtml}</div>
    `;

    card.addEventListener('click', () => {
      selectedDifficulty = diff.id;
      renderDifficulties();
      updateStartButton();
    });

    stack.appendChild(card);
  }
}

function updateStartButton() {
  const btn = document.getElementById('btn-start');
  btn.disabled = !(selectedCategory && selectedDifficulty);
}

function openSetup() {
  // Restore last picks if any.
  const last = Storage.get(LAST_CHOICE_KEY, {});
  if (last.category && QUIZ_DATA[last.category]) selectedCategory = last.category;
  if (last.difficulty && DIFFICULTIES[last.difficulty]) selectedDifficulty = last.difficulty;

  renderCategories();
  renderDifficulties();
  updateStartButton();
  showScreen('screen-setup');
}

function handleStartClick() {
  if (!selectedCategory || !selectedDifficulty) return;
  Storage.set(LAST_CHOICE_KEY, {
    category: selectedCategory,
    difficulty: selectedDifficulty
  });
  startGame(selectedCategory, selectedDifficulty);
}

// === GAME SCREEN ===

function startGame(categoryId, difficultyId) {
  const diff = DIFFICULTIES[difficultyId];
  const cat = QUIZ_DATA[categoryId];
  if (!diff || !cat) return;

  game = {
    categoryId,
    difficultyId,
    timePerQuestion: diff.timePerQuestion,
    questions: prepareQuiz(categoryId, diff.questions),
    currentIndex: 0,
    userAnswers: [],
    timeLeft: 0,
    timerInterval: null,
    answered: false
  };

  document.getElementById('game-meta').textContent = `${cat.name} · ${diff.name}`;
  document.getElementById('question-total').textContent = game.questions.length;

  showScreen('screen-game');
  renderCurrentQuestion();
}

function stopGame() {
  if (game?.timerInterval) clearInterval(game.timerInterval);
  game = null;
}

function renderCurrentQuestion() {
  if (!game) return;
  game.answered = false;

  const q = game.questions[game.currentIndex];

  document.getElementById('question-current').textContent = game.currentIndex + 1;
  document.getElementById('question-text').textContent = q.question;

  updateProgressBarWidth();

  const grid = document.getElementById('answers-grid');
  grid.innerHTML = '';
  q.options.forEach((option, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'answer-btn';
    btn.dataset.index = idx;
    btn.innerHTML = `
      <span class="answer-letter">${String.fromCharCode(65 + idx)}</span>
      <span class="answer-text"></span>
    `;
    btn.querySelector('.answer-text').textContent = option;
    btn.addEventListener('click', () => handleAnswer(idx));
    grid.appendChild(btn);
  });

  startTimer();
}

function updateProgressBarWidth() {
  const total = game.questions.length;
  const percent = (game.currentIndex / total) * 100;
  document.getElementById('progress-fill').style.width = `${percent}%`;
}

function startTimer() {
  clearInterval(game.timerInterval);
  game.timeLeft = game.timePerQuestion;
  updateTimerDisplay();
  game.timerInterval = setInterval(tickTimer, 1000);
}

function tickTimer() {
  game.timeLeft--;
  updateTimerDisplay();
  if (game.timeLeft <= 0) {
    handleAnswer(null);
  }
}

function updateTimerDisplay() {
  document.getElementById('timer-seconds').textContent = Math.max(0, game.timeLeft);
  const ratio = game.timeLeft / game.timePerQuestion;
  const fill = document.getElementById('progress-fill');
  if (ratio > 0.33)      fill.dataset.state = 'ok';
  else if (ratio > 0.15) fill.dataset.state = 'warn';
  else                   fill.dataset.state = 'crit';
}

function handleAnswer(chosenIndex) {
  if (!game || game.answered) return;
  game.answered = true;
  clearInterval(game.timerInterval);

  const q = game.questions[game.currentIndex];
  const isTimeout = chosenIndex === null;
  const isCorrect = !isTimeout && chosenIndex === q.correct;

  game.userAnswers.push({
    questionIndex: game.currentIndex,
    chosen: chosenIndex,
    correct: q.correct,
    isCorrect,
    isTimeout
  });

  // Neutral highlight: mark only the chosen button so the player doesn't see
  // correctness during the game. Actual result is revealed on the results screen.
  const buttons = document.querySelectorAll('.answer-btn');
  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    if (chosenIndex !== null && idx === chosenIndex) {
      btn.classList.add('selected');
    }
  });

  setTimeout(() => {
    if (!game) return; // user might have quit during the pause
    game.currentIndex++;
    if (game.currentIndex >= game.questions.length) {
      finishGame();
    } else {
      renderCurrentQuestion();
    }
  }, ANSWER_PAUSE_MS);
}

function finishGame() {
  if (game.timerInterval) clearInterval(game.timerInterval);
  game.timerInterval = null;

  const correctCount = game.userAnswers.filter(a => a.isCorrect).length;
  const total = game.questions.length;

  const previousBest = getBestScore(game.categoryId, game.difficultyId);
  const isNewRecord = previousBest === null || correctCount > previousBest;
  if (isNewRecord) {
    setBestScore(game.categoryId, game.difficultyId, correctCount);
  }

  renderResults({
    correctCount,
    total,
    previousBest,
    isNewRecord,
    questions: game.questions,
    answers: game.userAnswers
  });

  showScreen('screen-results');
}

// === RESULTS SCREEN ===

function getScoreMessage(percent) {
  if (percent === 100) return 'Perfect! 🎯';
  if (percent >= 70)   return 'Great job 👏';
  if (percent >= 50)   return 'Not bad 👍';
  return 'Keep practising 💪';
}

function renderResults(data) {
  const percent = Math.round((data.correctCount / data.total) * 100);

  document.getElementById('score-big').textContent = `${data.correctCount}/${data.total}`;
  document.getElementById('score-percent').textContent = `${percent}%`;
  document.getElementById('score-message').textContent = getScoreMessage(percent);

  const badge = document.getElementById('record-badge');
  const prev = document.getElementById('record-previous');
  if (data.isNewRecord) {
    badge.hidden = false;
    prev.hidden = true;
  } else {
    badge.hidden = true;
    if (data.previousBest !== null) {
      prev.textContent = `Best: ${data.previousBest}/${data.total}`;
      prev.hidden = false;
    } else {
      prev.hidden = true;
    }
  }

  renderReview(data.questions, data.answers);
}

function renderReview(questions, answers) {
  const list = document.getElementById('review-list');
  list.innerHTML = '';

  questions.forEach((q, idx) => {
    const a = answers[idx];

    const item = document.createElement('div');
    item.className = 'review-item ' + (a.isCorrect ? 'right' : 'wrong');

    const yourAnswerText = a.isTimeout ? "Time's up" : q.options[a.chosen];

    const qRow = document.createElement('div');
    qRow.className = 'q-row';
    qRow.innerHTML = '<span class="status-icon"></span><span class="q-text"></span>';
    qRow.querySelector('.status-icon').textContent = a.isCorrect ? '✓' : '✗';
    qRow.querySelector('.q-text').textContent = q.question;
    item.appendChild(qRow);

    const yourRow = document.createElement('div');
    yourRow.className = 'a-row';
    yourRow.innerHTML = `<span class="label">Your answer:</span> <span class="${a.isCorrect ? 'a-correct' : 'a-wrong'} value"></span>`;
    yourRow.querySelector('.value').textContent = yourAnswerText;
    item.appendChild(yourRow);

    if (!a.isCorrect) {
      const correctRow = document.createElement('div');
      correctRow.className = 'a-row';
      correctRow.innerHTML = '<span class="label">Correct:</span> <span class="a-correct value"></span>';
      correctRow.querySelector('.value').textContent = q.options[q.correct];
      item.appendChild(correctRow);
    }

    if (q.explanation) {
      const exp = document.createElement('div');
      exp.className = 'a-row explanation';
      exp.textContent = q.explanation;
      item.appendChild(exp);
    }

    list.appendChild(item);
  });
}

function handlePlayAgain() {
  if (!selectedCategory || !selectedDifficulty) {
    showScreen('screen-home');
    return;
  }
  startGame(selectedCategory, selectedDifficulty);
}

function handleHomeClick() {
  game = null;
  showScreen('screen-home');
}

// === INIT ===

document.addEventListener('DOMContentLoaded', () => {
  applyTheme(Storage.get(THEME_KEY, 'light'));
  generateBackgroundEmojis();

  document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
  document.getElementById('btn-back').addEventListener('click', handleBackClick);
  document.getElementById('btn-play').addEventListener('click', openSetup);
  document.getElementById('btn-start').addEventListener('click', handleStartClick);
  document.getElementById('btn-play-again').addEventListener('click', handlePlayAgain);
  document.getElementById('btn-home').addEventListener('click', handleHomeClick);

  updateBackButton();
});
