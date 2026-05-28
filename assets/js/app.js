// Quiz Blitz — main script.
// Handles theme, screens, setup, the game and the results.

// === KEYS FOR LOCALSTORAGE ===
const THEME_KEY = 'quiz_blitz_theme';
const BEST_SCORE_PREFIX = 'quiz_blitz_best_';
const LAST_CHOICE_KEY = 'quiz_blitz_last_choice';

// === DIFFICULTIES (questions count + seconds per question) ===
const DIFFICULTIES = {
  easy:   { id: 'easy',   name: 'Easy',   questions: 10, timePerQuestion: 20 },
  medium: { id: 'medium', name: 'Medium', questions: 15, timePerQuestion: 15 },
  hard:   { id: 'hard',   name: 'Hard',   questions: 20, timePerQuestion: 10 }
};

// Where the Back button should go from each screen.
const BACK_TARGETS = {
  'screen-setup': 'screen-home',
  'screen-game': 'screen-setup',
  'screen-results': 'screen-home'
};

// How long to wait after the player answers before moving to the next question (ms).
const ANSWER_PAUSE_MS = 1500;

// Background emojis behind the content.
const BACKGROUND_EMOJIS = ['🧠', '📚', '❓', '🎯', '📝', '💡', '🏆', '⏱️', '🎓', '⭐', '🤔', '✏️'];
const BACKGROUND_GRID_COLS = 8;
const BACKGROUND_GRID_ROWS = 8;
const BACKGROUND_SEED = 60;

// === GLOBAL STATE ===
let currentScreen = 'screen-home';
let selectedCategory = null;
let selectedDifficulty = null;
let game = null;


// =============================================
// SHUFFLE HELPERS
// =============================================

// Shuffle an array. Returns a new array, the original is not changed.
function shuffleArray(arr) {
  // Make a copy so we don't change the original array.
  const copy = arr.slice();

  // Walk through the array from the end, swap each item with a random earlier one.
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }

  return copy;
}

// Shuffle the options of one question and find the new index of the correct answer.
function prepareQuestion(question) {
  const correctAnswer = question.options[question.correct];
  const shuffledOptions = shuffleArray(question.options);

  // Find new position of the correct answer after shuffling.
  let newCorrectIndex = 0;
  for (let i = 0; i < shuffledOptions.length; i++) {
    if (shuffledOptions[i] === correctAnswer) {
      newCorrectIndex = i;
    }
  }

  return {
    question: question.question,
    options: shuffledOptions,
    correct: newCorrectIndex,
    explanation: question.explanation
  };
}

// Build a quiz: pick `count` random questions from a category and shuffle answers.
function prepareQuiz(categoryId, count) {
  const category = QUIZ_DATA[categoryId];
  if (!category) {
    console.warn('Unknown category: ' + categoryId);
    return [];
  }

  // 1) Shuffle all questions of the category.
  const shuffled = shuffleArray(category.questions);

  // 2) Take the first `count` of them.
  const selected = [];
  for (let i = 0; i < count; i++) {
    selected.push(shuffled[i]);
  }

  // 3) Shuffle the options of each chosen question.
  const prepared = [];
  for (let i = 0; i < selected.length; i++) {
    prepared.push(prepareQuestion(selected[i]));
  }

  return prepared;
}


// =============================================
// SCORE STORAGE
// =============================================

function bestScoreKey(categoryId, difficultyId) {
  return BEST_SCORE_PREFIX + categoryId + '_' + difficultyId;
}

function getBestScore(categoryId, difficultyId) {
  return Storage.get(bestScoreKey(categoryId, difficultyId), null);
}

function setBestScore(categoryId, difficultyId, score) {
  Storage.set(bestScoreKey(categoryId, difficultyId), score);
}


// =============================================
// SCREEN NAVIGATION
// =============================================

function showScreen(screenId) {
  // Hide all screens.
  const screens = document.querySelectorAll('.screen');
  for (let i = 0; i < screens.length; i++) {
    screens[i].classList.remove('active');
  }

  // Show the requested one.
  const target = document.getElementById(screenId);
  if (!target) {
    console.warn('Screen not found: ' + screenId);
    return;
  }
  target.classList.add('active');
  currentScreen = screenId;
  updateBackButton();
}

function updateBackButton() {
  const btn = document.getElementById('btn-back');
  if (!btn) return;
  if (BACK_TARGETS[currentScreen]) {
    btn.hidden = false;
  } else {
    btn.hidden = true;
  }
}

function handleBackClick() {
  const target = BACK_TARGETS[currentScreen];
  if (!target) return;

  // Ask for confirmation when quitting an active game.
  if (currentScreen === 'screen-game') {
    const confirmed = confirm('Quit the current game? Your progress will be lost.');
    if (!confirmed) return;
    stopGame();
  }

  showScreen(target);
}


// =============================================
// BACKGROUND DECORATION
// =============================================

// Returns a number between 0 and 1, always the same for the same input.
// Used so the emoji positions stay the same on every page load.
function fakeRandom(n) {
  const x = Math.sin(n * 9999) * 10000;
  return x - Math.floor(x);
}

function generateBackgroundEmojis() {
  const container = document.getElementById('bg-emojis');
  if (!container) return;
  container.innerHTML = '';

  const cellW = 100 / BACKGROUND_GRID_COLS;
  const cellH = 100 / BACKGROUND_GRID_ROWS;
  const jitterRange = 0.7;
  const margin = (1 - jitterRange) / 2;

  // Counter is the "seed" for fakeRandom. Each value is unique.
  let counter = BACKGROUND_SEED;

  for (let row = 0; row < BACKGROUND_GRID_ROWS; row++) {
    for (let col = 0; col < BACKGROUND_GRID_COLS; col++) {
      const span = document.createElement('span');
      span.className = 'bg-emoji';

      // Random emoji.
      counter++;
      const emojiIndex = Math.floor(fakeRandom(counter) * BACKGROUND_EMOJIS.length);
      span.textContent = BACKGROUND_EMOJIS[emojiIndex];

      // Random offset inside the cell.
      counter++;
      const jitterX = fakeRandom(counter) * jitterRange + margin;
      counter++;
      const jitterY = fakeRandom(counter) * jitterRange + margin;
      const left = col * cellW + jitterX * cellW;
      const top  = row * cellH + jitterY * cellH;

      // Random rotation, scale and opacity.
      counter++;
      const rotation = (fakeRandom(counter) - 0.5) * 60;
      counter++;
      const scale = 0.7 + fakeRandom(counter) * 0.8;
      counter++;
      const multiplier = (0.6 + fakeRandom(counter) * 0.8).toFixed(2);

      span.style.left = left + '%';
      span.style.top = top + '%';
      span.style.transform = 'rotate(' + rotation + 'deg) scale(' + scale + ')';
      span.style.setProperty('--multiplier', multiplier);

      container.appendChild(span);
    }
  }
}


// =============================================
// THEME
// =============================================

function applyTheme(theme) {
  const toggle = document.getElementById('theme-toggle');

  if (theme === 'dark') {
    document.body.classList.add('dark');
    if (toggle) toggle.textContent = '☀️';
  } else {
    document.body.classList.remove('dark');
    if (toggle) toggle.textContent = '🌙';
  }
}

function toggleTheme() {
  const current = Storage.get(THEME_KEY, 'light');
  let next;
  if (current === 'light') {
    next = 'dark';
  } else {
    next = 'light';
  }
  Storage.set(THEME_KEY, next);
  applyTheme(next);
}


// =============================================
// SETUP SCREEN
// =============================================

function renderCategories() {
  const grid = document.getElementById('category-grid');
  grid.innerHTML = '';

  const keys = Object.keys(QUIZ_DATA);
  for (let i = 0; i < keys.length; i++) {
    const cat = QUIZ_DATA[keys[i]];

    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'card card-category';
    card.dataset.categoryId = cat.id;
    if (selectedCategory === cat.id) {
      card.classList.add('selected');
    }

    card.innerHTML =
      '<span class="emoji">' + cat.emoji + '</span>' +
      '<span class="name">' + cat.name + '</span>';

    card.addEventListener('click', function () {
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

  const keys = Object.keys(DIFFICULTIES);
  for (let i = 0; i < keys.length; i++) {
    const diff = DIFFICULTIES[keys[i]];

    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'card card-difficulty';
    card.dataset.difficultyId = diff.id;
    if (selectedDifficulty === diff.id) {
      card.classList.add('selected');
    }

    // Get the record for this difficulty (only if some category is selected).
    let recordValue = null;
    if (selectedCategory) {
      recordValue = getBestScore(selectedCategory, diff.id);
    }

    let recordHtml;
    if (recordValue !== null) {
      recordHtml = '<strong>' + recordValue + '/' + diff.questions + '</strong>Record';
    } else {
      recordHtml = '<strong>—</strong>No record';
    }

    card.innerHTML =
      '<div class="left">' +
        '<span class="name">' + diff.name + '</span>' +
        '<span class="meta">' + diff.questions + ' questions · ' + diff.timePerQuestion + 's each</span>' +
      '</div>' +
      '<div class="record">' + recordHtml + '</div>';

    card.addEventListener('click', function () {
      selectedDifficulty = diff.id;
      renderDifficulties();
      updateStartButton();
    });

    stack.appendChild(card);
  }
}

function updateStartButton() {
  const btn = document.getElementById('btn-start');
  if (selectedCategory && selectedDifficulty) {
    btn.disabled = false;
  } else {
    btn.disabled = true;
  }
}

function openSetup() {
  // Restore the previous picks if there are any.
  const last = Storage.get(LAST_CHOICE_KEY, {});
  if (last.category && QUIZ_DATA[last.category]) {
    selectedCategory = last.category;
  }
  if (last.difficulty && DIFFICULTIES[last.difficulty]) {
    selectedDifficulty = last.difficulty;
  }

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


// =============================================
// GAME SCREEN
// =============================================

function startGame(categoryId, difficultyId) {
  const diff = DIFFICULTIES[difficultyId];
  const cat = QUIZ_DATA[categoryId];
  if (!diff || !cat) return;

  game = {
    categoryId: categoryId,
    difficultyId: difficultyId,
    timePerQuestion: diff.timePerQuestion,
    questions: prepareQuiz(categoryId, diff.questions),
    currentIndex: 0,
    userAnswers: [],
    timeLeft: 0,
    timerInterval: null,
    answered: false
  };

  document.getElementById('game-meta').textContent = cat.name + ' · ' + diff.name;
  document.getElementById('question-total').textContent = game.questions.length;

  showScreen('screen-game');
  renderCurrentQuestion();
}

function stopGame() {
  if (game && game.timerInterval) {
    clearInterval(game.timerInterval);
  }
  game = null;
}

function renderCurrentQuestion() {
  if (!game) return;
  game.answered = false;

  const q = game.questions[game.currentIndex];

  document.getElementById('question-current').textContent = game.currentIndex + 1;
  document.getElementById('question-text').textContent = q.question;

  updateProgressBarWidth();

  // Build the four answer buttons.
  const grid = document.getElementById('answers-grid');
  grid.innerHTML = '';

  for (let idx = 0; idx < q.options.length; idx++) {
    const option = q.options[idx];

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'answer-btn';
    btn.dataset.index = idx;

    const letter = String.fromCharCode(65 + idx); // 'A', 'B', 'C', 'D'
    btn.innerHTML =
      '<span class="answer-letter">' + letter + '</span>' +
      '<span class="answer-text"></span>';
    btn.querySelector('.answer-text').textContent = option;

    // Remember the index for the click handler.
    const myIndex = idx;
    btn.addEventListener('click', function () {
      handleAnswer(myIndex);
    });

    grid.appendChild(btn);
  }

  startTimer();
}

function updateProgressBarWidth() {
  const total = game.questions.length;
  const percent = (game.currentIndex / total) * 100;
  document.getElementById('progress-fill').style.width = percent + '%';
}

function startTimer() {
  clearInterval(game.timerInterval);
  game.timeLeft = game.timePerQuestion;
  updateTimerDisplay();
  game.timerInterval = setInterval(tickTimer, 1000);
}

function tickTimer() {
  game.timeLeft = game.timeLeft - 1;
  updateTimerDisplay();
  if (game.timeLeft <= 0) {
    handleAnswer(null);
  }
}

function updateTimerDisplay() {
  let secondsLeft = game.timeLeft;
  if (secondsLeft < 0) secondsLeft = 0;
  document.getElementById('timer-seconds').textContent = secondsLeft;

  const ratio = game.timeLeft / game.timePerQuestion;
  const fill = document.getElementById('progress-fill');

  if (ratio > 0.33) {
    fill.dataset.state = 'ok';
  } else if (ratio > 0.15) {
    fill.dataset.state = 'warn';
  } else {
    fill.dataset.state = 'crit';
  }
}

function handleAnswer(chosenIndex) {
  if (!game || game.answered) return;
  game.answered = true;
  clearInterval(game.timerInterval);

  const q = game.questions[game.currentIndex];
  const isTimeout = chosenIndex === null;

  let isCorrect = false;
  if (!isTimeout && chosenIndex === q.correct) {
    isCorrect = true;
  }

  game.userAnswers.push({
    questionIndex: game.currentIndex,
    chosen: chosenIndex,
    correct: q.correct,
    isCorrect: isCorrect,
    isTimeout: isTimeout
  });

  // Mark only the chosen button so the player doesn't see the right/wrong answer
  // during the game. The full review is shown on the results screen.
  const buttons = document.querySelectorAll('.answer-btn');
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].disabled = true;
    if (chosenIndex !== null && i === chosenIndex) {
      buttons[i].classList.add('selected');
    }
  }

  setTimeout(function () {
    if (!game) return; // player might have quit during the pause
    game.currentIndex = game.currentIndex + 1;
    if (game.currentIndex >= game.questions.length) {
      finishGame();
    } else {
      renderCurrentQuestion();
    }
  }, ANSWER_PAUSE_MS);
}

function finishGame() {
  if (game.timerInterval) {
    clearInterval(game.timerInterval);
  }
  game.timerInterval = null;

  // Count correct answers.
  let correctCount = 0;
  for (let i = 0; i < game.userAnswers.length; i++) {
    if (game.userAnswers[i].isCorrect) {
      correctCount = correctCount + 1;
    }
  }

  const total = game.questions.length;

  // Save best score if beaten.
  const previousBest = getBestScore(game.categoryId, game.difficultyId);
  let isNewRecord = false;
  if (previousBest === null || correctCount > previousBest) {
    isNewRecord = true;
  }
  if (isNewRecord) {
    setBestScore(game.categoryId, game.difficultyId, correctCount);
  }

  renderResults({
    correctCount: correctCount,
    total: total,
    previousBest: previousBest,
    isNewRecord: isNewRecord,
    questions: game.questions,
    answers: game.userAnswers
  });

  showScreen('screen-results');
}


// =============================================
// RESULTS SCREEN
// =============================================

function getScoreMessage(percent) {
  if (percent === 100) return 'Perfect! 🎯';
  if (percent >= 70)   return 'Great job 👏';
  if (percent >= 50)   return 'Not bad 👍';
  return 'Keep practising 💪';
}

function renderResults(data) {
  const percent = Math.round((data.correctCount / data.total) * 100);

  document.getElementById('score-big').textContent = data.correctCount + '/' + data.total;
  document.getElementById('score-percent').textContent = percent + '%';
  document.getElementById('score-message').textContent = getScoreMessage(percent);

  const badge = document.getElementById('record-badge');
  const prev  = document.getElementById('record-previous');

  if (data.isNewRecord) {
    badge.hidden = false;
    prev.hidden = true;
  } else {
    badge.hidden = true;
    if (data.previousBest !== null) {
      prev.textContent = 'Best: ' + data.previousBest + '/' + data.total;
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

  for (let i = 0; i < questions.length; i++) {
    const q = questions[i];
    const a = answers[i];

    const item = document.createElement('div');
    let className = 'review-item ';
    if (a.isCorrect) {
      className = className + 'right';
    } else {
      className = className + 'wrong';
    }
    item.className = className;

    // What the player picked (or "Time's up" on timeout).
    let yourAnswerText;
    if (a.isTimeout) {
      yourAnswerText = "Time's up";
    } else {
      yourAnswerText = q.options[a.chosen];
    }

    // Question row with status icon.
    const qRow = document.createElement('div');
    qRow.className = 'q-row';
    qRow.innerHTML = '<span class="status-icon"></span><span class="q-text"></span>';
    if (a.isCorrect) {
      qRow.querySelector('.status-icon').textContent = '✓';
    } else {
      qRow.querySelector('.status-icon').textContent = '✗';
    }
    qRow.querySelector('.q-text').textContent = q.question;
    item.appendChild(qRow);

    // "Your answer" row.
    const yourRow = document.createElement('div');
    yourRow.className = 'a-row';
    let valueClass;
    if (a.isCorrect) {
      valueClass = 'a-correct';
    } else {
      valueClass = 'a-wrong';
    }
    yourRow.innerHTML =
      '<span class="label">Your answer:</span> ' +
      '<span class="' + valueClass + ' value"></span>';
    yourRow.querySelector('.value').textContent = yourAnswerText;
    item.appendChild(yourRow);

    // "Correct" row, only shown when the player got it wrong.
    if (!a.isCorrect) {
      const correctRow = document.createElement('div');
      correctRow.className = 'a-row';
      correctRow.innerHTML = '<span class="label">Correct:</span> <span class="a-correct value"></span>';
      correctRow.querySelector('.value').textContent = q.options[q.correct];
      item.appendChild(correctRow);
    }

    // Optional explanation.
    if (q.explanation) {
      const exp = document.createElement('div');
      exp.className = 'a-row explanation';
      exp.textContent = q.explanation;
      item.appendChild(exp);
    }

    list.appendChild(item);
  }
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


// =============================================
// INIT (runs when the page is ready)
// =============================================

document.addEventListener('DOMContentLoaded', function () {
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
