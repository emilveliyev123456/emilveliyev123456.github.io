const questions = [
  {
    question: "What does HTML primarily provide on a web page?",
    answers: ["Structure and meaning", "Electrical power", "Network routing"],
    correctIndex: 0,
    explanation: "HTML describes the structure and meaning of page content.",
  },
  {
    question: "Which CSS unit is based on the root element's font size?",
    answers: ["px", "rem", "kg"],
    correctIndex: 1,
    explanation: "The rem unit is relative to the root element's font size.",
  },
  {
    question: "What does a loop help a basic program do?",
    answers: ["Repeat instructions", "Compress images", "Create a color palette"],
    correctIndex: 0,
    explanation: "A loop repeats instructions while its conditions allow.",
  },
];

const run = document.querySelector("#quiz-run");
const progress = document.querySelector("#quiz-progress");
const questionText = document.querySelector("#quiz-question");
const answers = document.querySelector("#quiz-answers");
const feedback = document.querySelector("#quiz-feedback");
const nextButton = document.querySelector("#quiz-next");
const results = document.querySelector("#quiz-results");
const scoreText = document.querySelector("#quiz-score");
const restartButton = document.querySelector("#quiz-restart");

let questionIndex = 0;
let score = 0;
let answered = false;

function renderQuestion({ focusAnswer = false } = {}) {
  const currentQuestion = questions[questionIndex];
  answered = false;
  progress.textContent = `Question ${questionIndex + 1} of ${questions.length} · Score ${score}`;
  questionText.textContent = currentQuestion.question;
  feedback.textContent = "Choose an answer.";
  nextButton.disabled = true;
  nextButton.textContent = questionIndex === questions.length - 1 ? "See final score" : "Next question";
  answers.replaceChildren();

  currentQuestion.answers.forEach((answer, answerIndex) => {
    const button = document.createElement("button");
    button.className = "quiz-answer";
    button.type = "button";
    button.textContent = answer;
    button.addEventListener("click", () => selectAnswer(answerIndex, button));
    answers.append(button);
  });
  if (focusAnswer) answers.querySelector("button").focus();
}

function selectAnswer(answerIndex, selectedButton) {
  if (answered) return;
  answered = true;
  const currentQuestion = questions[questionIndex];
  const isCorrect = answerIndex === currentQuestion.correctIndex;
  if (isCorrect) score += 1;

  [...answers.children].forEach((button, index) => {
    button.disabled = true;
    if (index === currentQuestion.correctIndex) button.classList.add("is-correct");
  });
  if (!isCorrect) selectedButton.classList.add("is-incorrect");
  feedback.textContent = `${isCorrect ? "Correct." : "Not quite."} ${currentQuestion.explanation}`;
  progress.textContent = `Question ${questionIndex + 1} of ${questions.length} · Score ${score}`;
  nextButton.disabled = false;
  nextButton.focus();
}

function showResults() {
  run.hidden = true;
  results.hidden = false;
  scoreText.textContent = `Final score: ${score} out of ${questions.length}.`;
  restartButton.focus();
}

nextButton.addEventListener("click", () => {
  if (!answered) return;
  if (questionIndex === questions.length - 1) {
    showResults();
    return;
  }
  questionIndex += 1;
  renderQuestion({ focusAnswer: true });
});

restartButton.addEventListener("click", () => {
  questionIndex = 0;
  score = 0;
  results.hidden = true;
  run.hidden = false;
  renderQuestion({ focusAnswer: true });
});

renderQuestion();
