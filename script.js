const ROUND_LENGTH = 8;
const ENCOURAGEMENT = [
  "Nice thinking!",
  "You are working hard!",
  "Keep going, math star!",
  "Great try!",
];

const homeScreen = document.querySelector("#home-screen");
const gameScreen = document.querySelector("#game-screen");
const summaryScreen = document.querySelector("#summary-screen");
const startButton = document.querySelector("#start-button");
const playAgainButton = document.querySelector("#play-again-button");
const progressText = document.querySelector("#progress-text");
const scoreText = document.querySelector("#score-text");
const animationLayer = document.querySelector("#animation-layer");
const visualAid = document.querySelector("#visual-aid");
const problemText = document.querySelector("#problem-text");
const answers = document.querySelector("#answers");
const feedback = document.querySelector("#feedback");
const summaryTitle = document.querySelector("#summary-title");
const summaryText = document.querySelector("#summary-text");

let questions = [];
let currentIndex = 0;
let score = 0;
let acceptingAnswers = true;

function getSelectedMode() {
  return document.querySelector("input[name='mode']:checked").value;
}

function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function createQuestion(mode) {
  const operation =
    mode === "mixed" ? (Math.random() > 0.5 ? "addition" : "subtraction") : mode;

  if (operation === "addition") {
    const left = randomNumber(0, 5);
    const right = randomNumber(0, 5);
    const answer = left + right;

    return {
      prompt: `${left} + ${right} = ?`,
      answer,
      visualCount: answer,
    };
  }

  const start = randomNumber(3, 10);
  const takeAway = randomNumber(0, start);
  const answer = start - takeAway;

  return {
    prompt: `${start} - ${takeAway} = ?`,
    answer,
    visualCount: start,
  };
}

function createChoices(answer) {
  const choices = new Set([answer]);

  while (choices.size < 3) {
    const offset = randomNumber(-3, 3);
    const choice = Math.max(0, answer + offset);
    choices.add(choice);
  }

  return shuffle([...choices]);
}

function startRound() {
  const mode = getSelectedMode();
  questions = Array.from({ length: ROUND_LENGTH }, () => createQuestion(mode));
  currentIndex = 0;
  score = 0;

  showScreen(gameScreen);
  renderQuestion();
}

function showScreen(screen) {
  [homeScreen, gameScreen, summaryScreen].forEach((section) => {
    section.classList.toggle("hidden", section !== screen);
  });
}

function renderQuestion() {
  const question = questions[currentIndex];
  acceptingAnswers = true;
  feedback.textContent = "";
  progressText.textContent = `Question ${currentIndex + 1} of ${ROUND_LENGTH}`;
  scoreText.textContent = `Score: ${score}`;
  problemText.textContent = question.prompt;
  visualAid.textContent = "⭐".repeat(Math.min(question.visualCount, 10));
  answers.innerHTML = "";
  animationLayer.innerHTML = "";

  createChoices(question.answer).forEach((choice) => {
    const button = document.createElement("button");
    button.className = "answer-button";
    button.type = "button";
    button.textContent = choice;
    button.addEventListener("click", () => selectAnswer(button, choice));
    answers.append(button);
  });
}

function selectAnswer(button, choice) {
  if (!acceptingAnswers) {
    return;
  }

  acceptingAnswers = false;
  const question = questions[currentIndex];
  const isCorrect = choice === question.answer;

  if (isCorrect) {
    score += 1;
    button.classList.add("correct");
    feedback.textContent = "Correct! " + randomEncouragement();
    playCorrectAnimation();
  } else {
    button.classList.add("incorrect");
    feedback.textContent = `Good try! The answer is ${question.answer}.`;
    markCorrectAnswer(question.answer);
    playWrongAnimation();
  }

  scoreText.textContent = `Score: ${score}`;
  window.setTimeout(nextStep, 1400);
}

function markCorrectAnswer(correctAnswer) {
  [...answers.children].forEach((button) => {
    if (Number(button.textContent) === correctAnswer) {
      button.classList.add("correct");
    }
  });
}

function playCorrectAnimation() {
  restartCardAnimation("correct-pulse");

  Array.from({ length: 10 }).forEach((_, index) => {
    const star = document.createElement("span");
    star.className = "celebration-star";
    star.textContent = index % 2 === 0 ? "⭐" : "✨";
    star.style.setProperty("--x", `${randomNumber(20, 80)}%`);
    star.style.setProperty("--y", `${randomNumber(18, 58)}%`);
    star.style.setProperty("--dx", `${randomNumber(-180, 180)}px`);
    star.style.setProperty("--dy", `${randomNumber(-140, 120)}px`);
    animationLayer.append(star);
    star.addEventListener("animationend", () => star.remove());
  });
}

function playWrongAnimation() {
  restartCardAnimation("wrong-shake");

  const cloud = document.createElement("span");
  cloud.className = "oops-cloud";
  cloud.textContent = "💭";
  cloud.style.setProperty("--x", "50%");
  cloud.style.setProperty("--y", "28%");
  animationLayer.append(cloud);
  cloud.addEventListener("animationend", () => cloud.remove());
}

function restartCardAnimation(className) {
  gameScreen.classList.remove("correct-pulse", "wrong-shake");
  void gameScreen.offsetWidth;
  gameScreen.classList.add(className);
  gameScreen.addEventListener(
    "animationend",
    () => gameScreen.classList.remove(className),
    { once: true },
  );
}

function nextStep() {
  currentIndex += 1;

  if (currentIndex >= questions.length) {
    showSummary();
    return;
  }

  renderQuestion();
}

function showSummary() {
  summaryTitle.textContent =
    score === ROUND_LENGTH ? "Amazing math!" : "Great practice!";
  summaryText.textContent = `You got ${score} out of ${ROUND_LENGTH} correct.`;
  showScreen(summaryScreen);
}

function randomEncouragement() {
  return ENCOURAGEMENT[randomNumber(0, ENCOURAGEMENT.length - 1)];
}

startButton.addEventListener("click", startRound);
playAgainButton.addEventListener("click", () => showScreen(homeScreen));
