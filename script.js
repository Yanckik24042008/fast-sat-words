const words = [
  { eng: "abundant", rus: "обильный" },
  { eng: "ambiguous", rus: "двусмысленный" },
  { eng: "analyze", rus: "анализировать" },
  { eng: "conclude", rus: "делать вывод" },
  { eng: "contrast", rus: "противопоставлять" },
  { eng: "credible", rus: "достоверный" },
  { eng: "debate", rus: "спор / дебаты" },
  { eng: "decline", rus: "снижение / уменьшаться" },
  { eng: "emphasize", rus: "подчеркивать" },
  { eng: "evidence", rus: "доказательство" },
  { eng: "imply", rus: "подразумевать" },
  { eng: "infer", rus: "делать вывод" },
  { eng: "interpret", rus: "интерпретировать" },
  { eng: "maintain", rus: "поддерживать / утверждать" },
  { eng: "notion", rus: "понятие / идея" },
  { eng: "predict", rus: "предсказывать" },
  { eng: "significant", rus: "значительный" },
  { eng: "subtle", rus: "тонкий / едва заметный" },
  { eng: "sufficient", rus: "достаточный" },
  { eng: "undermine", rus: "подрывать" },
  { eng: "valid", rus: "обоснованный" },
  { eng: "assert", rus: "утверждать" },
  { eng: "assume", rus: "предполагать" },
  { eng: "beneficial", rus: "полезный" },
  { eng: "complex", rus: "сложный" },
  { eng: "consistent", rus: "последовательный" },
  { eng: "context", rus: "контекст" },
  { eng: "derive", rus: "получать / выводить" },
  { eng: "distinct", rus: "отличный / отдельный" },
  { eng: "evaluate", rus: "оценивать" },
  { eng: "exclude", rus: "исключать" },
  { eng: "expand", rus: "расширять" },
  { eng: "factor", rus: "фактор" },
  { eng: "focus", rus: "сосредотачиваться" },
  { eng: "function", rus: "функция / роль" },
  { eng: "hypothesis", rus: "гипотеза" },
  { eng: "impact", rus: "влияние" },
  { eng: "indicate", rus: "указывать" },
  { eng: "method", rus: "метод" },
  { eng: "objective", rus: "объективный / цель" },
  { eng: "occur", rus: "происходить" },
  { eng: "perspective", rus: "точка зрения" },
  { eng: "primary", rus: "основной" },
  { eng: "principle", rus: "принцип" },
  { eng: "process", rus: "процесс" },
  { eng: "relevant", rus: "относящийся к делу" },
  { eng: "require", rus: "требовать" },
  { eng: "respond", rus: "отвечать" },
  { eng: "restrict", rus: "ограничивать" },
  { eng: "structure", rus: "структура" },
  { eng: "theory", rus: "теория" },
  { eng: "vary", rus: "изменяться" },

  { eng: "accurate", rus: "точный" },
  { eng: "adapt", rus: "адаптироваться" },
  { eng: "adequate", rus: "достаточный" },
  { eng: "advocate", rus: "защищать / сторонник" },
  { eng: "allocate", rus: "распределять" },
  { eng: "alternative", rus: "альтернатива" },
  { eng: "approach", rus: "подход" },
  { eng: "approximate", rus: "приблизительный" },
  { eng: "arbitrary", rus: "произвольный" },
  { eng: "aspect", rus: "аспект" },
  { eng: "attribute", rus: "приписывать / свойство" },
  { eng: "bias", rus: "предвзятость" },
  { eng: "capacity", rus: "способность / вместимость" },
  { eng: "clarify", rus: "прояснять" },
  { eng: "coherent", rus: "связный / логичный" },
  { eng: "compensate", rus: "компенсировать" },
  { eng: "component", rus: "компонент" },
  { eng: "comprehensive", rus: "всесторонний" },
  { eng: "concept", rus: "понятие" },
  { eng: "conduct", rus: "проводить / поведение" },
  { eng: "consequence", rus: "последствие" },
  { eng: "considerable", rus: "значительный" },
  { eng: "constitute", rus: "составлять" },
  { eng: "constraint", rus: "ограничение" },
  { eng: "conventional", rus: "обычный / традиционный" },
  { eng: "correspond", rus: "соответствовать" },
  { eng: "criteria", rus: "критерии" },
  { eng: "crucial", rus: "решающий / крайне важный" },
  { eng: "deduce", rus: "выводить логически" },
  { eng: "demonstrate", rus: "демонстрировать" },
  { eng: "dimension", rus: "измерение / размер" },
  { eng: "diminish", rus: "уменьшать" },
  { eng: "discrepancy", rus: "несоответствие" },
  { eng: "display", rus: "показывать" },
  { eng: "dominant", rus: "доминирующий" },
  { eng: "efficient", rus: "эффективный" },
  { eng: "eliminate", rus: "устранять" },
  { eng: "emerge", rus: "возникать" },
  { eng: "equivalent", rus: "эквивалентный" },
  { eng: "establish", rus: "устанавливать" },
  { eng: "estimate", rus: "оценивать приблизительно" },
  { eng: "evident", rus: "очевидный" },
  { eng: "explicit", rus: "явный" },
  { eng: "facilitate", rus: "облегчать" },
  { eng: "fundamental", rus: "основополагающий" },
  { eng: "generate", rus: "создавать" },
  { eng: "identify", rus: "определять / выявлять" },
  { eng: "illustrate", rus: "иллюстрировать" },
  { eng: "implicit", rus: "подразумеваемый" },
  { eng: "inherent", rus: "присущий" },
  { eng: "initial", rus: "начальный" },
  { eng: "justify", rus: "обосновывать" },
  { eng: "mechanism", rus: "механизм" },
  { eng: "minor", rus: "незначительный" },
  { eng: "modify", rus: "изменять" },
  { eng: "obtain", rus: "получать" },
  { eng: "outcome", rus: "результат" },
  { eng: "precede", rus: "предшествовать" },
  { eng: "presume", rus: "предполагать" },
  { eng: "previous", rus: "предыдущий" },
  { eng: "proportion", rus: "пропорция / доля" },
  { eng: "pursue", rus: "преследовать цель" },
  { eng: "qualitative", rus: "качественный" },
  { eng: "quantitative", rus: "количественный" },
  { eng: "radical", rus: "радикальный / коренной" },
  { eng: "reinforce", rus: "усиливать" },
  { eng: "reject", rus: "отвергать" },
  { eng: "rely", rus: "полагаться" },
  { eng: "resolve", rus: "решать" },
  { eng: "retain", rus: "сохранять" },
  { eng: "reveal", rus: "раскрывать" },
  { eng: "scope", rus: "масштаб / охват" },
  { eng: "sequence", rus: "последовательность" },
  { eng: "shift", rus: "сдвиг / изменяться" },
  { eng: "specify", rus: "уточнять" },
  { eng: "stable", rus: "стабильный" },
  { eng: "strategy", rus: "стратегия" },
  { eng: "subsequent", rus: "последующий" },
  { eng: "substitute", rus: "заменять" },
  { eng: "sum", rus: "сумма / итог" },
  { eng: "survey", rus: "обзор / опрос" },
  { eng: "symbolic", rus: "символический" },
  { eng: "technique", rus: "методика" },
  { eng: "temporary", rus: "временный" },
  { eng: "trend", rus: "тенденция" },
  { eng: "ultimate", rus: "окончательный" },
  { eng: "undergo", rus: "претерпевать" },
  { eng: "utilize", rus: "использовать" }
];

const startScreen = document.getElementById("start-screen");
const trainingScreen = document.getElementById("training-screen");
const testScreen = document.getElementById("test-screen");

const startBtn = document.getElementById("start-btn");
const pauseBtn = document.getElementById("pause-btn");
const finishBtn = document.getElementById("finish-btn");
const restartBtn = document.getElementById("restart-btn");

const wordCountSelect = document.getElementById("word-count");
const speedSelect = document.getElementById("speed");
const studyTimeSelect = document.getElementById("study-time");

const wordElement = document.getElementById("word");
const translationElement = document.getElementById("translation");
const timerElement = document.getElementById("timer");
const wordCard = document.getElementById("word-card");

const progressElement = document.getElementById("progress");
const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const resultElement = document.getElementById("result");
const mistakesElement = document.getElementById("mistakes");

let wordInterval;
let timerInterval;

let selectedWords = [];
let testQuestions = [];
let mistakes = [];

let timeLeft = 900;
let currentQuestion = 0;
let score = 0;
let tiltDirection = 1;
let isPaused = false;
let currentSpeed = 200;

startBtn.addEventListener("click", startTraining);
pauseBtn.addEventListener("click", togglePause);
finishBtn.addEventListener("click", finishTraining);
restartBtn.addEventListener("click", restartApp);

function showScreen(screen) {
  startScreen.classList.remove("active");
  trainingScreen.classList.remove("active");
  testScreen.classList.remove("active");

  screen.classList.add("active");
}

function startTraining() {
  const wordCount = Number(wordCountSelect.value);
  currentSpeed = Number(speedSelect.value);
  timeLeft = Number(studyTimeSelect.value);

  selectedWords = shuffleArray([...words]).slice(0, wordCount);

  isPaused = false;
  pauseBtn.textContent = "Pause";

  showScreen(trainingScreen);
  updateTimer();
  showRandomWord();

  clearInterval(wordInterval);
  clearInterval(timerInterval);

  wordInterval = setInterval(showRandomWord, currentSpeed);
  timerInterval = setInterval(countdown, 1000);
}

function showRandomWord() {
  if (isPaused) return;

  const randomIndex = Math.floor(Math.random() * selectedWords.length);
  const item = selectedWords[randomIndex];

  wordElement.textContent = item.eng;
  translationElement.textContent = item.rus;

  tiltDirection *= -1;
  wordCard.style.transform = `rotate(${tiltDirection * 25}deg)`;
}

function countdown() {
  if (isPaused) return;

  timeLeft--;
  updateTimer();

  if (timeLeft <= 0) {
    finishTraining();
  }
}

function updateTimer() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  timerElement.textContent =
    `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function togglePause() {
  isPaused = !isPaused;

  if (isPaused) {
    pauseBtn.textContent = "Resume";
    wordElement.textContent = "Paused";
    translationElement.textContent = "";
    wordCard.style.transform = "rotate(0deg)";
  } else {
    pauseBtn.textContent = "Pause";
    showRandomWord();
  }
}

function finishTraining() {
  clearInterval(wordInterval);
  clearInterval(timerInterval);
  startTest();
}

function startTest() {
  showScreen(testScreen);

  score = 0;
  currentQuestion = 0;
  mistakes = [];
  resultElement.textContent = "";
  mistakesElement.innerHTML = "";

  testQuestions = [];

  selectedWords.forEach(word => {
    testQuestions.push({
      type: "eng-to-rus",
      word: word
    });

    testQuestions.push({
      type: "rus-to-eng",
      word: word
    });
  });

  testQuestions = shuffleArray(testQuestions);

  showQuestion();
}

function showQuestion() {
  answersElement.innerHTML = "";

  const current = testQuestions[currentQuestion];
  const correctWord = current.word;

  progressElement.textContent =
    `Question ${currentQuestion + 1} / ${testQuestions.length}`;

  if (current.type === "eng-to-rus") {
    questionElement.textContent = `What does "${correctWord.eng}" mean?`;
    createAnswerButtons(correctWord.rus, "rus");
  } else {
    questionElement.textContent = `Choose the English word for "${correctWord.rus}"`;
    createAnswerButtons(correctWord.eng, "eng");
  }
}

function createAnswerButtons(correctAnswer, language) {
  const wrongAnswers = selectedWords
    .map(word => word[language])
    .filter(answer => answer !== correctAnswer);

  const choices = shuffleArray([
    correctAnswer,
    ...shuffleArray(wrongAnswers).slice(0, 3)
  ]);

  choices.forEach(choice => {
    const button = document.createElement("button");
    button.textContent = choice;
    button.classList.add("answer-btn");

    button.addEventListener("click", () => {
      checkAnswer(choice, correctAnswer);
    });

    answersElement.appendChild(button);
  });
}

function checkAnswer(selectedAnswer, correctAnswer) {
  if (selectedAnswer === correctAnswer) {
    score++;
  } else {
    const current = testQuestions[currentQuestion];

    mistakes.push({
      eng: current.word.eng,
      rus: current.word.rus,
      selected: selectedAnswer,
      correct: correctAnswer
    });
  }

  currentQuestion++;

  if (currentQuestion < testQuestions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  progressElement.textContent = "";
  questionElement.textContent = "Quiz finished!";
  answersElement.innerHTML = "";

  const accuracy = Math.round((score / testQuestions.length) * 100);

  resultElement.textContent =
    `Your score: ${score} / ${testQuestions.length} (${accuracy}%)`;

  if (mistakes.length > 0) {
    mistakesElement.innerHTML =
      "<strong>Mistakes:</strong><br>" +
      mistakes
        .map(mistake =>
          `${mistake.eng} — ${mistake.rus}<br>
           Your answer: ${mistake.selected}<br>
           Correct: ${mistake.correct}<br>`
        )
        .join("<br>");
  } else {
    mistakesElement.innerHTML = "Perfect. No mistakes.";
  }
}

function restartApp() {
  clearInterval(wordInterval);
  clearInterval(timerInterval);
  showScreen(startScreen);
}

function shuffleArray(array) {
  return array.sort(() => Math.random() - 0.5);
}