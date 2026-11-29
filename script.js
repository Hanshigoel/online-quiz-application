// The quiz questions are stored as objects in an array.
const questions = [
  {
    question: "What does CPU stand for?",
    answers: ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Control Processing User"],
    correct: 0
  },
  {
    question: "Which device is used to type text into a computer?",
    answers: ["Monitor", "Keyboard", "Speaker", "Printer"],
    correct: 1
  },
  {
    question: "Which of these is an input device?",
    answers: ["Mouse", "Monitor", "Projector", "Speaker"],
    correct: 0
  },
  {
    question: "What is the main purpose of RAM?",
    answers: ["To print documents", "To temporarily store data in use", "To connect to Wi-Fi", "To show pictures"],
    correct: 1
  },
  {
    question: "Which one is an operating system?",
    answers: ["Windows", "Google Chrome", "Microsoft Word", "YouTube"],
    correct: 0
  }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question");
const answersBox = document.getElementById("answers");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("next-button");
const quizSection = document.getElementById("quiz");
const resultSection = document.getElementById("result");
const scoreText = document.getElementById("score");

function showQuestion() {
  answered = false;
  nextButton.disabled = true;
  feedback.textContent = "";
  questionNumber.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;

  const question = questions[currentQuestion];
  questionText.textContent = question.question;
  answersBox.innerHTML = "";

  question.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.textContent = answer;
    button.className = "answer-button";
    button.addEventListener("click", () => chooseAnswer(index, button));
    answersBox.appendChild(button);
  });
}

function chooseAnswer(selectedIndex, selectedButton) {
  if (answered) return;
  answered = true;

  const correctIndex = questions[currentQuestion].correct;
  const buttons = answersBox.querySelectorAll("button");
  buttons.forEach(button => button.disabled = true);

  if (selectedIndex === correctIndex) {
    score++;
    selectedButton.classList.add("correct");
    feedback.textContent = "Correct! Well done.";
  } else {
    selectedButton.classList.add("wrong");
    buttons[correctIndex].classList.add("correct");
    feedback.textContent = "Not quite. The correct answer is highlighted.";
  }

  nextButton.disabled = false;
}

nextButton.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    quizSection.hidden = true;
    resultSection.hidden = false;
    scoreText.textContent = `Your score: ${score} out of ${questions.length}`;
  }
});

document.getElementById("restart-button").addEventListener("click", () => {
  currentQuestion = 0;
  score = 0;
  resultSection.hidden = true;
  quizSection.hidden = false;
  showQuestion();
});

showQuestion();
