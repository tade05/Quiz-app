
  //  QUESTION BANK — 20 per difficulty
  const allQuestions = [
    // ── EASY ──
    { question: "What colour is the sky on a clear day?",             options: ["Green","Blue","Red","Yellow"],              answer: "Blue",         difficulty: "easy" },
    { question: "How many days are in a week?",                       options: ["5","6","7","8"],                            answer: "7",            difficulty: "easy" },
    { question: "What animal says 'moo'?",                            options: ["Dog","Cat","Cow","Pig"],                    answer: "Cow",          difficulty: "easy" },
    { question: "What shape has 3 sides?",                            options: ["Square","Circle","Triangle","Hexagon"],     answer: "Triangle",     difficulty: "easy" },
    { question: "Which planet do we live on?",                        options: ["Mars","Venus","Earth","Jupiter"],           answer: "Earth",        difficulty: "easy" },
    { question: "How many fingers does a human hand have?",           options: ["4","5","6","3"],                            answer: "5",            difficulty: "easy" },
    { question: "What do bees make?",                                 options: ["Milk","Honey","Butter","Juice"],            answer: "Honey",        difficulty: "easy" },
    { question: "How many months are in a year?",                     options: ["10","11","12","13"],                        answer: "12",           difficulty: "easy" },
    { question: "What colour are bananas?",                           options: ["Red","Blue","Yellow","Green"],              answer: "Yellow",       difficulty: "easy" },
    { question: "How many wheels does a bicycle have?",               options: ["1","2","3","4"],                            answer: "2",            difficulty: "easy" },
    { question: "What is 5 + 3?",                                     options: ["6","7","8","9"],                            answer: "8",            difficulty: "easy" },
    { question: "What season comes after summer?",                    options: ["Spring","Winter","Autumn","Rain"],          answer: "Autumn",       difficulty: "easy" },
    { question: "Which animal has a very long neck?",                 options: ["Elephant","Giraffe","Lion","Zebra"],        answer: "Giraffe",      difficulty: "easy" },
    { question: "What do you use to write on a blackboard?",          options: ["Pen","Pencil","Chalk","Marker"],            answer: "Chalk",        difficulty: "easy" },
    { question: "How many legs does a spider have?",                  options: ["6","8","10","4"],                           answer: "8",            difficulty: "easy" },
    { question: "What is the opposite of hot?",                       options: ["Warm","Cool","Cold","Dry"],                 answer: "Cold",         difficulty: "easy" },
    { question: "Which fruit is red and heart-shaped?",               options: ["Apple","Mango","Grape","Strawberry"],       answer: "Strawberry",   difficulty: "easy" },
    { question: "What do you call a baby dog?",                       options: ["Kitten","Cub","Puppy","Lamb"],              answer: "Puppy",        difficulty: "easy" },
    { question: "What is 10 - 4?",                                    options: ["4","5","6","7"],                            answer: "6",            difficulty: "easy" },
    { question: "How many sides does a square have?",                 options: ["3","4","5","6"],                            answer: "4",            difficulty: "easy" },

    // ── MEDIUM ──
    { question: "What is the capital of France?",                     options: ["London","Rome","Paris","Berlin"],           answer: "Paris",        difficulty: "medium" },
    { question: "What is 12 × 12?",                                   options: ["124","144","132","148"],                    answer: "144",          difficulty: "medium" },
    { question: "Which ocean is the largest?",                        options: ["Atlantic","Indian","Arctic","Pacific"],     answer: "Pacific",      difficulty: "medium" },
    { question: "How many continents are there?",                     options: ["5","6","7","8"],                            answer: "7",            difficulty: "medium" },
    { question: "What gas do plants absorb from the air?",            options: ["Oxygen","Nitrogen","CO₂","Hydrogen"],       answer: "CO₂",          difficulty: "medium" },
    { question: "Who wrote Romeo and Juliet?",                        options: ["Dickens","Austen","Shakespeare","Poe"],     answer: "Shakespeare",  difficulty: "medium" },
    { question: "What is the capital of Nigeria?",                    options: ["Lagos","Kano","Ibadan","Abuja"],            answer: "Abuja",        difficulty: "medium" },
    { question: "How many hours are in a day?",                       options: ["12","20","24","48"],                        answer: "24",           difficulty: "medium" },
    { question: "Which planet is known as the Red Planet?",           options: ["Venus","Saturn","Mars","Neptune"],          answer: "Mars",         difficulty: "medium" },
    { question: "What is the boiling point of water in °C?",          options: ["90","95","100","110"],                      answer: "100",          difficulty: "medium" },
    { question: "How many players are on a football (soccer) team?",  options: ["9","10","11","12"],                         answer: "11",           difficulty: "medium" },
    { question: "What is the largest mammal in the world?",           options: ["Elephant","Blue Whale","Giraffe","Shark"],  answer: "Blue Whale",   difficulty: "medium" },
    { question: "Which country is home to the kangaroo?",             options: ["Brazil","India","Australia","Canada"],      answer: "Australia",    difficulty: "medium" },
    { question: "What is 25% of 200?",                                options: ["25","40","50","75"],                        answer: "50",           difficulty: "medium" },
    { question: "What language is spoken in Brazil?",                 options: ["Spanish","Portuguese","French","English"],  answer: "Portuguese",   difficulty: "medium" },
    { question: "How many zeros are in one million?",                 options: ["4","5","6","7"],                            answer: "6",            difficulty: "medium" },
    { question: "What is the capital of Japan?",                      options: ["Beijing","Seoul","Bangkok","Tokyo"],        answer: "Tokyo",        difficulty: "medium" },
    { question: "Which organ pumps blood around the body?",           options: ["Lungs","Liver","Heart","Kidney"],           answer: "Heart",        difficulty: "medium" },
    { question: "What is H₂O commonly known as?",                     options: ["Salt","Sugar","Water","Acid"],              answer: "Water",        difficulty: "medium" },
    { question: "How many sides does a hexagon have?",                options: ["5","6","7","8"],                            answer: "6",            difficulty: "medium" },

    // ── HARD ──
    { question: "What is the powerhouse of the cell?",                options: ["Nucleus","Ribosome","Mitochondria","Chloroplast"], answer: "Mitochondria", difficulty: "hard" },
    { question: "Which element has the symbol 'Au'?",                 options: ["Silver","Iron","Gold","Aluminium"],         answer: "Gold",         difficulty: "hard" },
    { question: "In what year did World War II end?",                  options: ["1943","1944","1945","1946"],                answer: "1945",         difficulty: "hard" },
    { question: "What is the square root of 169?",                    options: ["11","12","13","14"],                        answer: "13",           difficulty: "hard" },
    { question: "Which country invented the printing press?",         options: ["China","England","Germany","France"],       answer: "Germany",      difficulty: "hard" },
    { question: "How many bones are in the adult human body?",        options: ["196","206","216","186"],                    answer: "206",          difficulty: "hard" },
    { question: "What is the chemical formula for table salt?",       options: ["NaCl","KCl","CaCl","MgCl"],                answer: "NaCl",         difficulty: "hard" },
    { question: "Who painted the Mona Lisa?",                         options: ["Picasso","Michelangelo","Da Vinci","Monet"],answer: "Da Vinci",     difficulty: "hard" },
    { question: "What is the speed of light (approx.) in km/s?",      options: ["200,000","300,000","400,000","150,000"],    answer: "300,000",      difficulty: "hard" },
    { question: "Which planet has the most moons?",                   options: ["Jupiter","Saturn","Uranus","Neptune"],      answer: "Saturn",       difficulty: "hard" },
    { question: "What is the longest river in the world?",            options: ["Amazon","Congo","Nile","Yangtze"],          answer: "Nile",         difficulty: "hard" },
    { question: "In which year did man first land on the Moon?",      options: ["1965","1967","1969","1971"],                answer: "1969",         difficulty: "hard" },
    { question: "What is the atomic number of carbon?",               options: ["4","6","8","12"],                           answer: "6",            difficulty: "hard" },
    { question: "Who developed the theory of relativity?",            options: ["Newton","Bohr","Einstein","Hawking"],       answer: "Einstein",     difficulty: "hard" },
    { question: "What is the capital of Australia?",                  options: ["Sydney","Melbourne","Brisbane","Canberra"], answer: "Canberra",     difficulty: "hard" },
    { question: "What is 15% of 300?",                                options: ["30","40","45","50"],                        answer: "45",           difficulty: "hard" },
    { question: "Which gas makes up most of Earth's atmosphere?",     options: ["Oxygen","CO₂","Nitrogen","Argon"],          answer: "Nitrogen",     difficulty: "hard" },
    { question: "How many chromosomes does a human cell have?",       options: ["23","44","46","48"],                        answer: "46",           difficulty: "hard" },
    { question: "What is the hardest natural substance on Earth?",    options: ["Gold","Iron","Diamond","Quartz"],           answer: "Diamond",      difficulty: "hard" },
    { question: "Which ocean lies between Africa and Australia?",     options: ["Atlantic","Pacific","Arctic","Indian"],     answer: "Indian",       difficulty: "hard" },
  ];

  //  GAME STATE
  let questions    = [];    // questions for this round (shuffled)
  let currentIndex = 0;    // which question is showing right now


  let userAnswers  = [];

  let timerInterval = null;
  let totalSeconds  = 600;  // 10 minutes
  const TOTAL_TIME  = 600;

  const LETTERS = ['A', 'B', 'C', 'D']; // for labelling options

  //  HELPERS

  function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
  }

  function formatTime(seconds) {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  }

  function getHighScore() { return parseInt(localStorage.getItem('quizHighScore')) || 0; }
  function saveHighScore(n) { localStorage.setItem('quizHighScore', n); }

  // Show saved high score on start page load
  document.getElementById('display-high-score').textContent = getHighScore();

  //  START QUIZ
  function startQuiz() {
    const difficulty = document.getElementById('difficulty').value;
    const filtered   = allQuestions.filter(q => q.difficulty === difficulty);
    questions        = shuffle(filtered).slice(0, 20);

    // Fill userAnswers with null (unanswered) for every question
    userAnswers  = questions.map(() => null);
    currentIndex = 0;
    totalSeconds = TOTAL_TIME;

    showScreen('quiz-screen');
    renderQuestion();
    startTimer();
  }

  //  TIMER — counts down from 10:00 for whole quiz
  function startTimer() {
    clearInterval(timerInterval);
    const timerEl = document.getElementById('timer');
    timerEl.textContent = formatTime(totalSeconds);
    timerEl.classList.remove('urgent');

    timerInterval = setInterval(function() {
      totalSeconds--;
      timerEl.textContent = formatTime(totalSeconds);
      if (totalSeconds <= 120) timerEl.classList.add('urgent');
      if (totalSeconds <= 0) {
        clearInterval(timerInterval);
        submitQuiz(); // auto-submit when time runs out
      }
    }, 1000);
  }

  // ════════════════════════════════════════
  //  RENDER the current question
  // ════════════════════════════════════════
  function renderQuestion() {
    const q           = questions[currentIndex];
    const savedAnswer = userAnswers[currentIndex]; // what user picked before (if any)

    // Update counter text
    document.getElementById('question-counter').textContent =
      `Question ${currentIndex + 1} of ${questions.length}`;
    document.getElementById('question-number').textContent =
      `Question ${currentIndex + 1}`;

    // Show/hide the "Skipped" badge
    document.getElementById('skipped-badge').style.display =
      (savedAnswer === '') ? 'inline-block' : 'none';

    // Show the question text
    document.getElementById('question-text').textContent = q.question;

    // Build answer option buttons
    const container = document.getElementById('options-container');
    container.innerHTML = '';

    q.options.forEach(function(option, i) {
      const btn = document.createElement('button');
      btn.className = 'option-btn';

      // If user already selected this option, highlight it
      if (savedAnswer === option) btn.classList.add('selected');

      btn.innerHTML = `<span class="option-label">${LETTERS[i]}</span> ${option}`;
      btn.onclick   = function() { selectOption(option); };
      container.appendChild(btn);
    });

    // Update navigation buttons
    document.getElementById('back-btn').disabled = (currentIndex === 0);
    document.getElementById('next-btn').disabled = (currentIndex === questions.length - 1);

    // Update progress dots
    renderDots();

    // Update unanswered count note
    updateUnansweredNote();
  }

  //  RENDER progress dots
  function renderDots() {
    const row = document.getElementById('dots-row');
    row.innerHTML = '';

    questions.forEach(function(_, i) {
      const dot = document.createElement('div');
      dot.className = 'dot';

      // Apply status classes
      if (i === currentIndex)        dot.classList.add('current');
      if (userAnswers[i] !== null && userAnswers[i] !== '') dot.classList.add('answered');
      if (userAnswers[i] === '')     dot.classList.add('skipped');

      // Clicking a dot jumps to that question
      dot.onclick = function() {
        currentIndex = i;
        renderQuestion();
      };

      row.appendChild(dot);
    });
  }
  //  UPDATE the unanswered count note
  function updateUnansweredNote() {
    // Count questions with no answer yet (null = untouched, '' = skipped)
    const unanswered = userAnswers.filter(a => a === null || a === '').length;
    const noteEl     = document.getElementById('unanswered-note');

    if (unanswered === 0) {
      noteEl.textContent = 'All questions answered';
      noteEl.className   = 'unanswered-note';
    } else {
      noteEl.textContent = `${unanswered} question${unanswered > 1 ? 's' : ''} unanswered`;
      noteEl.className   = 'unanswered-note warn';
    }
  }

  //  SELECT an answer option
  function selectOption(option) {
    // Save the selection
    userAnswers[currentIndex] = option;

    // Update button styles — highlight selected, remove others
    const allBtns = document.querySelectorAll('.option-btn');
    allBtns.forEach(function(btn, i) {
      btn.classList.toggle('selected', questions[currentIndex].options[i] === option);
    });

    // Refresh dots + unanswered count
    renderDots();
    updateUnansweredNote();
  }

  //  BACK — go to previous question
  function goBack() {
    if (currentIndex > 0) {
      currentIndex--;
      renderQuestion();
    }
  }

  //  NEXT — go to next question
  function goNext() {
    if (currentIndex < questions.length - 1) {
      currentIndex++;
      renderQuestion();
    }
  }

  //  SUBMIT QUIZ — lock in all answers
  function submitQuiz() {
    clearInterval(timerInterval);

    // Count unanswered questions before submitting
    const unanswered = userAnswers.filter(a => a === null || a === '').length;

    // If some are unanswered, ask user to confirm
    if (unanswered > 0 && totalSeconds > 0) {
      const confirmed = confirm(
        `You have ${unanswered} unanswered question${unanswered > 1 ? 's' : ''}.\n\nSubmit anyway?`
      );
      if (!confirmed) {
        // Resume timer
        startTimer();
        return;
      }
    }

    showResults();
  }

  //  SHOW RESULTS
  function showResults() {
    clearInterval(timerInterval);
    showScreen('result-screen');

    // Calculate score — compare each answer to the correct one
    let score = 0;
    questions.forEach(function(q, i) {
      if (userAnswers[i] === q.answer) score++;
    });

    const total      = questions.length;
    const skipped    = userAnswers.filter(a => a === '').length;
    const percent    = Math.round((score / total) * 100);
    const timeTaken  = TOTAL_TIME - totalSeconds;
    const highScore  = getHighScore();

    // Display stats
    document.getElementById('final-score').textContent      = `${score}/${total}`;
    document.getElementById('time-used').textContent        = formatTime(timeTaken);
    document.getElementById('skipped-count').textContent    = skipped;
    document.getElementById('final-high-score').textContent = `${highScore}/20`;

    // Save new high score if beaten
    if (score > highScore) {
      saveHighScore(score);
      document.getElementById('final-high-score').textContent = `${score}/20`;
      document.getElementById('new-record').style.display = 'block';
    } else {
      document.getElementById('new-record').style.display = 'none';
    }

    // Result message
    if (totalSeconds <= 0) {
      document.getElementById('result-icon').textContent  = '⏰';
      document.getElementById('result-title').textContent = "Time's Up!";
      document.getElementById('result-message').textContent = `You scored ${score}/20 before time ran out.`;
    } else if (percent === 100) {
      document.getElementById('result-icon').textContent  = '🏆';
      document.getElementById('result-title').textContent = 'Perfect Score!';
      document.getElementById('result-message').textContent = 'You answered every question correctly.';
    } else if (percent >= 70) {
      document.getElementById('result-icon').textContent  = '✓';
      document.getElementById('result-title').textContent = 'Great Result!';
      document.getElementById('result-message').textContent = `You scored ${percent}%. Well done!`;
    } else if (percent >= 40) {
      document.getElementById('result-icon').textContent  = '📋';
      document.getElementById('result-title').textContent = 'Not Bad';
      document.getElementById('result-message').textContent = `You scored ${percent}%. Keep practicing.`;
    } else {
      document.getElementById('result-icon').textContent  = '📚';
      document.getElementById('result-title').textContent = 'Keep Studying';
      document.getElementById('result-message').textContent = `You scored ${percent}%. Try again!`;
    }
  }

  //  RESTART & GO HOME
  function restartQuiz() { startQuiz(); }

  function goHome() {
    clearInterval(timerInterval);
    document.getElementById('display-high-score').textContent = getHighScore();
    showScreen('start-screen');
  }


  