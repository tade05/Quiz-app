// ============================================================
//  QUIZ APPLICATION
//  A timed, difficulty-based multiple-choice quiz game.
// ============================================================

'use strict';

// ============================================================
//  CONSTANTS
// ============================================================

const QUIZ_DURATION_SECONDS = 600; // 10 minutes
const QUESTIONS_PER_ROUND   = 20;
const OPTION_LABELS         = ['A', 'B', 'C', 'D'];
const HIGH_SCORE_KEY        = 'quizHighScore';

// Answer state sentinels
const ANSWER_UNATTEMPTED = null; // Question has not been visited
const ANSWER_SKIPPED     = '';   // User explicitly skipped this question

// ============================================================
//  QUESTION BANK — 20 questions per difficulty level
// ============================================================

const QUESTION_BANK = [

  // ── EASY ──────────────────────────────────────────────────
  { question: 'What colour is the sky on a clear day?',            options: ['Green',  'Blue',         'Red',         'Yellow'],       answer: 'Blue',      difficulty: 'easy'   },
  { question: 'How many days are in a week?',                      options: ['5',      '6',            '7',           '8'],            answer: '7',         difficulty: 'easy'   },
  { question: "What animal says 'moo'?",                           options: ['Dog',    'Cat',          'Cow',         'Pig'],          answer: 'Cow',       difficulty: 'easy'   },
  { question: 'What shape has 3 sides?',                           options: ['Square', 'Circle',       'Triangle',    'Hexagon'],      answer: 'Triangle', difficulty: 'easy'   },
  { question: 'Which planet do we live on?',                       options: ['Mars',   'Venus',        'Earth',       'Jupiter'],      answer: 'Earth',     difficulty: 'easy'   },
  { question: 'How many fingers does a human hand have?',          options: ['4',      '5',            '6',           '3'],            answer: '5',         difficulty: 'easy'   },
  { question: 'What do bees make?',                                options: ['Milk',   'Honey',        'Butter',      'Juice'],        answer: 'Honey',     difficulty: 'easy'   },
  { question: 'How many months are in a year?',                    options: ['10',     '11',           '12',          '13'],           answer: '12',        difficulty: 'easy'   },
  { question: 'What colour are bananas?',                          options: ['Red',    'Blue',         'Yellow',      'Green'],        answer: 'Yellow',    difficulty: 'easy'   },
  { question: 'How many wheels does a bicycle have?',              options: ['1',      '2',            '3',           '4'],            answer: '2',         difficulty: 'easy'   },
  { question: 'What is 5 + 3?',                                    options: ['6',      '7',            '8',           '9'],            answer: '8',         difficulty: 'easy'   },
  { question: 'What season comes after summer?',                   options: ['Spring', 'Winter',       'Autumn',      'Rain'],         answer: 'Autumn',    difficulty: 'easy'   },
  { question: 'Which animal has a very long neck?',                options: ['Elephant','Giraffe',     'Lion',        'Zebra'],        answer: 'Giraffe',   difficulty: 'easy'   },
  { question: 'What do you use to write on a blackboard?',         options: ['Pen',    'Pencil',       'Chalk',       'Marker'],       answer: 'Chalk',     difficulty: 'easy'   },
  { question: 'How many legs does a spider have?',                 options: ['6',      '8',            '10',          '4'],            answer: '8',         difficulty: 'easy'   },
  { question: 'What is the opposite of hot?',                      options: ['Warm',   'Cool',         'Cold',        'Dry'],          answer: 'Cold',      difficulty: 'easy'   },
  { question: 'Which fruit is red and heart-shaped?',              options: ['Apple',  'Mango',        'Grape',       'Strawberry'],   answer: 'Strawberry',difficulty: 'easy'   },
  { question: 'What do you call a baby dog?',                      options: ['Kitten', 'Cub',          'Puppy',       'Lamb'],         answer: 'Puppy',     difficulty: 'easy'   },
  { question: 'What is 10 - 4?',                                   options: ['4',      '5',            '6',           '7'],            answer: '6',         difficulty: 'easy'   },
  { question: 'How many sides does a square have?',                options: ['3',      '4',            '5',           '6'],            answer: '4',         difficulty: 'easy'   },

  // ── MEDIUM ────────────────────────────────────────────────
  { question: 'What is the capital of France?',                    options: ['London',    'Rome',        'Paris',       'Berlin'],      answer: 'Paris',     difficulty: 'medium' },
  { question: 'What is 12 × 12?',                                  options: ['124',       '144',         '132',         '148'],         answer: '144',       difficulty: 'medium' },
  { question: 'Which ocean is the largest?',                       options: ['Atlantic',  'Indian',      'Arctic',      'Pacific'],     answer: 'Pacific',   difficulty: 'medium' },
  { question: 'How many continents are there?',                    options: ['5',         '6',           '7',           '8'],           answer: '7',         difficulty: 'medium' },
  { question: 'What gas do plants absorb from the air?',           options: ['Oxygen',    'Nitrogen',    'CO₂',         'Hydrogen'],    answer: 'CO₂',       difficulty: 'medium' },
  { question: 'Who wrote Romeo and Juliet?',                       options: ['Dickens',   'Austen',      'Shakespeare', 'Poe'],            answer: 'Shakespeare',  difficulty: 'medium' },
  { question: 'What is the capital of Nigeria?',                   options: ['Lagos',     'Kano',        'Ibadan',      'Abuja'],       answer: 'Abuja',     difficulty: 'medium' },
  { question: 'How many hours are in a day?',                      options: ['12',        '20',          '24',          '48'],          answer: '24',        difficulty: 'medium' },
  { question: 'Which planet is known as the Red Planet?',          options: ['Venus',     'Saturn',      'Mars',        'Neptune'],     answer: 'Mars',      difficulty: 'medium' },
  { question: 'What is the boiling point of water in °C?',         options: ['90',        '95',          '100',         '110'],         answer: '100',       difficulty: 'medium' },
  { question: 'How many players are on a football (soccer) team?', options: ['9',         '10',          '11',          '12'],          answer: '11',        difficulty: 'medium' },
  { question: 'What is the largest mammal in the world?',          options: ['Elephant',  'Blue Whale',  'Giraffe',     'Shark'],          answer: 'Blue Whale',   difficulty: 'medium' },
  { question: 'Which country is home to the kangaroo?',            options: ['Brazil',    'India',       'Australia',   'Canada'],         answer: 'Australia',    difficulty: 'medium' },
  { question: 'What is 25% of 200?',                               options: ['25',        '40',          '50',          '75'],          answer: '50',        difficulty: 'medium' },
  { question: 'What language is spoken in Brazil?',                options: ['Spanish',   'Portuguese',  'French',      'English'],        answer: 'Portuguese',   difficulty: 'medium' },
  { question: 'How many zeros are in one million?',                options: ['4',         '5',           '6',           '7'],           answer: '6',         difficulty: 'medium' },
  { question: 'What is the capital of Japan?',                     options: ['Beijing',   'Seoul',       'Bangkok',     'Tokyo'],       answer: 'Tokyo',     difficulty: 'medium' },
  { question: 'Which organ pumps blood around the body?',          options: ['Lungs',     'Liver',       'Heart',       'Kidney'],      answer: 'Heart',     difficulty: 'medium' },
  { question: 'What is H₂O commonly known as?',                    options: ['Salt',      'Sugar',       'Water',       'Acid'],        answer: 'Water',     difficulty: 'medium' },
  { question: 'How many sides does a hexagon have?',               options: ['5',         '6',           '7',           '8'],           answer: '6',         difficulty: 'medium' },

  // ── HARD ──────────────────────────────────────────────────
  { question: 'What is the powerhouse of the cell?',               options: ['Nucleus',    'Ribosome',   'Mitochondria', 'Chloroplast'],   answer: 'Mitochondria', difficulty: 'hard'   },
  { question: "Which element has the symbol 'Au'?",                options: ['Silver',     'Iron',       'Gold',         'Aluminium'],  answer: 'Gold',      difficulty: 'hard'   },
  { question: 'In what year did World War II end?',                 options: ['1943',       '1944',       '1945',         '1946'],       answer: '1945',      difficulty: 'hard'   },
  { question: 'What is the square root of 169?',                   options: ['11',         '12',         '13',           '14'],         answer: '13',        difficulty: 'hard'   },
  { question: 'Which country invented the printing press?',        options: ['China',      'England',    'Germany',      'France'],     answer: 'Germany',   difficulty: 'hard'   },
  { question: 'How many bones are in the adult human body?',       options: ['196',        '206',        '216',          '186'],        answer: '206',       difficulty: 'hard'   },
  { question: 'What is the chemical formula for table salt?',      options: ['NaCl',       'KCl',        'CaCl',         'MgCl'],       answer: 'NaCl',      difficulty: 'hard'   },
  { question: 'Who painted the Mona Lisa?',                        options: ['Picasso',    'Michelangelo','Da Vinci',    'Monet'],      answer: 'Da Vinci',  difficulty: 'hard'   },
  { question: 'What is the speed of light (approx.) in km/s?',     options: ['200,000',    '300,000',    '400,000',      '150,000'],    answer: '300,000',   difficulty: 'hard'   },
  { question: 'Which planet has the most moons?',                  options: ['Jupiter',    'Saturn',     'Uranus',       'Neptune'],    answer: 'Saturn',    difficulty: 'hard'   },
  { question: 'What is the longest river in the world?',           options: ['Amazon',     'Congo',      'Nile',         'Yangtze'],    answer: 'Nile',      difficulty: 'hard'   },
  { question: 'In which year did man first land on the Moon?',     options: ['1965',       '1967',       '1969',         '1971'],       answer: '1969',      difficulty: 'hard'   },
  { question: 'What is the atomic number of carbon?',              options: ['4',          '6',          '8',            '12'],         answer: '6',         difficulty: 'hard'   },
  { question: 'Who developed the theory of relativity?',           options: ['Newton',     'Bohr',       'Einstein',     'Hawking'],    answer: 'Einstein',  difficulty: 'hard'   },
  { question: 'What is the capital of Australia?',                 options: ['Sydney',     'Melbourne',  'Brisbane',     'Canberra'],   answer: 'Canberra',  difficulty: 'hard'   },
  { question: 'What is 15% of 300?',                               options: ['30',         '40',         '45',           '50'],         answer: '45',        difficulty: 'hard'   },
  { question: "Which gas makes up most of Earth's atmosphere?",    options: ['Oxygen',     'CO₂',        'Nitrogen',     'Argon'],      answer: 'Nitrogen',  difficulty: 'hard'   },
  { question: 'How many chromosomes does a human cell have?',      options: ['23',         '44',         '46',           '48'],         answer: '46',        difficulty: 'hard'   },
  { question: 'What is the hardest natural substance on Earth?',   options: ['Gold',       'Iron',       'Diamond',      'Quartz'],     answer: 'Diamond',   difficulty: 'hard'   },
  { question: 'Which ocean lies between Africa and Australia?',    options: ['Atlantic',   'Pacific',    'Arctic',       'Indian'],     answer: 'Indian',    difficulty: 'hard'   },

];

// ============================================================
//  GAME STATE
// ============================================================

/**
 * Mutable state for the current quiz session.
 * Encapsulated in one object for clarity and ease of reset.
 *
 * @property {Object[]} questions    - Shuffled subset of QUESTION_BANK for this round.
 * @property {Array}    userAnswers  - Per-question answer state:
 *                                     null  → unattempted
 *                                     ''    → skipped
 *                                     string → the option the user selected
 * @property {number}   currentIndex - Index of the question currently displayed.
 * @property {number}   secondsLeft  - Remaining countdown seconds.
 * @property {number|null} timerId   - setInterval handle; null when timer is stopped.
 */
const state = {
  questions:    [],
  userAnswers:  [],
  currentIndex: 0,
  secondsLeft:  QUIZ_DURATION_SECONDS,
  timerId:      null,
};

// ============================================================
//  UTILITY FUNCTIONS
// ============================================================

/**
 * Fisher–Yates in-place shuffle.
 * @param {Array} array
 * @returns {Array} The same array, shuffled.
 */
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

/**
 * Format a duration in seconds as MM:SS.
 * @param {number} totalSeconds
 * @returns {string}
 */
function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

/**
 * Switch the visible screen.
 * @param {string} screenId - The id of the screen element to activate.
 */
function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(screen => screen.classList.remove('active'));
  document.getElementById(screenId).classList.add('active');
}

// ============================================================
//  PERSISTENCE — high score via localStorage
// ============================================================

function getHighScore() {
  return parseInt(localStorage.getItem(HIGH_SCORE_KEY), 10) || 0;
}

function saveHighScore(score) {
  localStorage.setItem(HIGH_SCORE_KEY, score);
}

// Display the saved high score on the start screen at page load.
document.getElementById('display-high-score').textContent = getHighScore();

// ============================================================
//  QUIZ LIFECYCLE
// ============================================================

/** Initialise and start a new quiz round. */
function startQuiz() {
  const difficulty = document.getElementById('difficulty').value;
  const pool       = QUESTION_BANK.filter(q => q.difficulty === difficulty);

  state.questions    = shuffleArray(pool).slice(0, QUESTIONS_PER_ROUND);
  state.userAnswers  = state.questions.map(() => ANSWER_UNATTEMPTED);
  state.currentIndex = 0;
  state.secondsLeft  = QUIZ_DURATION_SECONDS;

  showScreen('quiz-screen');
  renderQuestion();
  startTimer();
}

/** Alias used by the "Play Again" button on the result screen. */
function restartQuiz() {
  startQuiz();
}

/** Return to the start screen, stopping any active timer. */
function goHome() {
  stopTimer();
  document.getElementById('display-high-score').textContent = getHighScore();
  showScreen('start-screen');
}

// ============================================================
//  TIMER
// ============================================================

/** Start (or restart) the countdown timer. */
function startTimer() {
  stopTimer();

  const timerEl = document.getElementById('timer');
  timerEl.textContent = formatTime(state.secondsLeft);
  timerEl.classList.remove('urgent');

  state.timerId = setInterval(() => {
    state.secondsLeft--;
    timerEl.textContent = formatTime(state.secondsLeft);

    if (state.secondsLeft <= 120) timerEl.classList.add('urgent');

    if (state.secondsLeft <= 0) {
      stopTimer();
      submitQuiz(); // Auto-submit when time expires
    }
  }, 1000);
}

/** Stop the countdown timer without side-effects. */
function stopTimer() {
  clearInterval(state.timerId);
  state.timerId = null;
}

// ============================================================
//  RENDERING
// ============================================================

/** Render the current question and all associated UI. */
function renderQuestion() {
  const question     = state.questions[state.currentIndex];
  const savedAnswer  = state.userAnswers[state.currentIndex];
  const isLastQuestion = state.currentIndex === state.questions.length - 1;

  // ── Counter & heading ──────────────────────────────────────
  document.getElementById('question-counter').textContent =
    `Question ${state.currentIndex + 1} of ${state.questions.length}`;

  document.getElementById('question-number').textContent =
    `Question ${state.currentIndex + 1}`;

  // ── Skipped badge ──────────────────────────────────────────
  document.getElementById('skipped-badge').style.display =
    savedAnswer === ANSWER_SKIPPED ? 'inline-block' : 'none';

  // ── Question text ──────────────────────────────────────────
  document.getElementById('question-text').textContent = question.question;

  // ── Answer options ─────────────────────────────────────────
  const container = document.getElementById('options-container');
  container.innerHTML = '';

  question.options.forEach((option, index) => {
    const button = document.createElement('button');
    button.className = 'option-btn';

    if (savedAnswer === option) button.classList.add('selected');

    button.innerHTML = `<span class="option-label">${OPTION_LABELS[index]}</span> ${option}`;
    button.addEventListener('click', () => selectOption(option));

    container.appendChild(button);
  });

  // ── Navigation buttons ─────────────────────────────────────
  document.getElementById('back-btn').disabled = state.currentIndex === 0;
  document.getElementById('next-btn').disabled = isLastQuestion;

  // ── Progress dots & unanswered note ───────────────────────
  renderProgressDots();
  updateUnansweredNote();
}

/** Render the row of progress indicator dots. */
function renderProgressDots() {
  const row = document.getElementById('dots-row');
  row.innerHTML = '';

  state.questions.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.className = 'dot';

    if (index === state.currentIndex)                         dot.classList.add('current');
    if (state.userAnswers[index] === ANSWER_SKIPPED)          dot.classList.add('skipped');
    if (state.userAnswers[index] && state.userAnswers[index] !== ANSWER_SKIPPED) {
      dot.classList.add('answered');
    }

    // Allow clicking a dot to jump directly to that question.
    dot.addEventListener('click', () => {
      state.currentIndex = index;
      renderQuestion();
    });

    row.appendChild(dot);
  });
}

/** Update the unanswered-question count note below the progress dots. */
function updateUnansweredNote() {
  const unansweredCount = state.userAnswers.filter(
    a => a === ANSWER_UNATTEMPTED || a === ANSWER_SKIPPED
  ).length;

  const noteEl = document.getElementById('unanswered-note');

  if (unansweredCount === 0) {
    noteEl.textContent = 'All questions answered';
    noteEl.className   = 'unanswered-note';
  } else {
    const label = unansweredCount === 1 ? 'question' : 'questions';
    noteEl.textContent = `${unansweredCount} ${label} unanswered`;
    noteEl.className   = 'unanswered-note warn';
  }
}

// ============================================================
//  USER INTERACTIONS
// ============================================================

/**
 * Record the user's answer for the current question and update the UI.
 * @param {string} selectedOption - The option text the user clicked.
 */
function selectOption(selectedOption) {
  state.userAnswers[state.currentIndex] = selectedOption;

  document.querySelectorAll('.option-btn').forEach((button, index) => {
    const isSelected = state.questions[state.currentIndex].options[index] === selectedOption;
    button.classList.toggle('selected', isSelected);
  });

  renderProgressDots();
  updateUnansweredNote();
}

/** Navigate to the previous question. */
function goBack() {
  if (state.currentIndex > 0) {
    state.currentIndex--;
    renderQuestion();
  }
}

/** Navigate to the next question. */
function goNext() {
  if (state.currentIndex < state.questions.length - 1) {
    state.currentIndex++;
    renderQuestion();
  }
}

// ============================================================
//  SUBMISSION
// ============================================================

/**
 * Attempt to submit the quiz.
 * If there are unanswered questions and time remains, prompt the user to confirm.
 */
function submitQuiz() {
  stopTimer();

  const unansweredCount = state.userAnswers.filter(
    a => a === ANSWER_UNATTEMPTED || a === ANSWER_SKIPPED
  ).length;

  // Warn if questions are unanswered and the timer was not the trigger.
  if (unansweredCount > 0 && state.secondsLeft > 0) {
    const label     = unansweredCount === 1 ? 'question' : 'questions';
    const confirmed = confirm(
      `You have ${unansweredCount} unanswered ${label}.\n\nSubmit anyway?`
    );

    if (!confirmed) {
      startTimer(); // Resume countdown
      return;
    }
  }

  showResults();
}

// ============================================================
//  RESULTS
// ============================================================

/** Calculate the final score and render the result screen. */
function showResults() {
  stopTimer();
  showScreen('result-screen');

  // ── Score calculation ──────────────────────────────────────
  const totalQuestions = state.questions.length;
  const correctCount   = state.questions.reduce((count, question, index) => {
    return count + (state.userAnswers[index] === question.answer ? 1 : 0);
  }, 0);

  const skippedCount   = state.userAnswers.filter(a => a === ANSWER_SKIPPED).length;
  const percentScore   = Math.round((correctCount / totalQuestions) * 100);
  const secondsUsed    = QUIZ_DURATION_SECONDS - state.secondsLeft;
  const previousBest   = getHighScore();

  // ── Populate stat elements ─────────────────────────────────
  document.getElementById('final-score').textContent   = `${correctCount}/${totalQuestions}`;
  document.getElementById('time-used').textContent     = formatTime(secondsUsed);
  document.getElementById('skipped-count').textContent = skippedCount;

  // ── High score ─────────────────────────────────────────────
  if (correctCount > previousBest) {
    saveHighScore(correctCount);
    document.getElementById('final-high-score').textContent = `${correctCount}/20`;
    document.getElementById('new-record').style.display     = 'block';
  } else {
    document.getElementById('final-high-score').textContent = `${previousBest}/20`;
    document.getElementById('new-record').style.display     = 'none';
  }

  // ── Result message ─────────────────────────────────────────
  const resultIcon    = document.getElementById('result-icon');
  const resultTitle   = document.getElementById('result-title');
  const resultMessage = document.getElementById('result-message');

  if (state.secondsLeft <= 0) {
    resultIcon.textContent    = '⏰';
    resultTitle.textContent   = "Time's Up!";
    resultMessage.textContent = `You scored ${correctCount}/20 before time ran out.`;
  } else if (percentScore === 100) {
    resultIcon.textContent    = '🏆';
    resultTitle.textContent   = 'Perfect Score!';
    resultMessage.textContent = 'You answered every question correctly.';
  } else if (percentScore >= 70) {
    resultIcon.textContent    = '✓';
    resultTitle.textContent   = 'Great Result!';
    resultMessage.textContent = `You scored ${percentScore}%. Well done!`;
  } else if (percentScore >= 40) {
    resultIcon.textContent    = '📋';
    resultTitle.textContent   = 'Not Bad';
    resultMessage.textContent = `You scored ${percentScore}%. Keep practising.`;
  } else {
    resultIcon.textContent    = '📚';
    resultTitle.textContent   = 'Keep Studying';
    resultMessage.textContent = `You scored ${percentScore}%. Try again!`;
  }
}