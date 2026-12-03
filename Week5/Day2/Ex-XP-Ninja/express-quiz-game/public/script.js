
const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const feedbackElement = document.getElementById("feedback");

const progressElement = document.getElementById("progress");
const scoreElement = document.getElementById("score");
const timerElement = document.getElementById("timer");
const progressFill = document.getElementById("progress-fill");

const submitButton = document.getElementById("submit-btn");
const nextButton = document.getElementById("next-btn");
const restartButton = document.getElementById("restart-btn");

const quizArea = document.getElementById("quiz-area");
const resultArea = document.getElementById("result-area");

let questions = [];
let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let answered = false;
let timer = null;
let timeLeft = 20;

const QUESTION_TIME = 20;

// Load questions from Express API
async function loadQuestions() {
    try {
        const response = await fetch("/api/questions");

        if (!response.ok) {
            throw new Error("Unable to load questions");
        }

        questions = await response.json();

        currentQuestion = 0;
        score = 0;

        quizArea.hidden = false;
        resultArea.hidden = true;

        showQuestion();

    } catch (error) {
        questionElement.textContent =
            "Error loading questions. Please refresh the page.";
        console.error(error);
    }
}

// Display one question
function showQuestion() {
    clearInterval(timer);

    selectedAnswer = null;
    answered = false;
    timeLeft = QUESTION_TIME;

    const question = questions[currentQuestion];

    questionElement.textContent = question.question;

    progressElement.textContent =
        `Question ${currentQuestion + 1} / ${questions.length}`;

    scoreElement.textContent = `Score: ${score}`;

    progressFill.style.width =
        `${(currentQuestion / questions.length) * 100}%`;

    feedbackElement.textContent = "";

    submitButton.disabled = true;
    submitButton.hidden = false;
    nextButton.hidden = true;

    answersElement.innerHTML = "";

    question.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.textContent = option;
        button.className = "answer";

        button.addEventListener("click", () => {
            selectAnswer(index);
        });

        answersElement.appendChild(button);
    });

    updateTimer();
    timer = setInterval(updateTimer, 1000);
}

// Select an answer
function selectAnswer(index) {
    if (answered) return;

    selectedAnswer = index;

    const buttons = document.querySelectorAll(".answer");

    buttons.forEach((button, i) => {
        button.classList.toggle("selected", i === index);
    });

    submitButton.disabled = false;
}

// Countdown timer
function updateTimer() {
    timerElement.textContent = `⏱ ${timeLeft}s`;

    if (timeLeft <= 0) {
        clearInterval(timer);

        if (!answered) {
            checkAnswer(true);
        }

        return;
    }

    timeLeft--;
}

// Submit and check answer
async function checkAnswer(timeExpired = false) {
    if (answered) return;

    if (selectedAnswer === null && !timeExpired) return;

    answered = true;
    clearInterval(timer);

    const question = questions[currentQuestion];

    submitButton.disabled = true;
    nextButton.hidden = false;

    try {
        const response = await fetch("/api/answer", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                questionId: question.id,
                answer: timeExpired ? -1 : selectedAnswer
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Answer verification failed");
        }

        const buttons = document.querySelectorAll(".answer");

        buttons.forEach((button, index) => {
            button.disabled = true;

            if (index === result.correctAnswer) {
                button.classList.add("correct");
            }

            if (index === selectedAnswer && !result.correct) {
                button.classList.add("wrong");
            }
        });

        if (result.correct) {
            score++;
            feedbackElement.textContent = "Correct! 🎉 " + result.explanation;
            feedbackElement.style.color = "green";
        } else {
            feedbackElement.textContent =
                (timeExpired ? "Time is up! ⏰ " : "Incorrect! ❌ ") +
                "Correct answer: " +
                question.options[result.correctAnswer] +
                ". " + result.explanation;

            feedbackElement.style.color = "red";
        }

        scoreElement.textContent = `Score: ${score}`;

    } catch (error) {
        feedbackElement.textContent = error.message;
        feedbackElement.style.color = "red";
        nextButton.hidden = true;
        submitButton.hidden = true;
    }
}

// Go to next question
function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

// Display final score
function showResult() {
    clearInterval(timer);

    quizArea.hidden = true;
    resultArea.hidden = false;

    progressFill.style.width = "100%";

    document.getElementById("final-score").textContent =
        `Your score: ${score} / ${questions.length}`;

    const percentage = (score / questions.length) * 100;

    let message = "";

    if (percentage === 100) {
        message = "Excellent! Perfect score! 🏆";
    } else if (percentage >= 70) {
        message = "Very good! Keep it up! 👏";
    } else if (percentage >= 50) {
        message = "Good effort! Keep practicing! 💪";
    } else {
        message = "Keep learning and try again! 📚";
    }

    document.getElementById("final-message").textContent = message;
}

// Event listeners
submitButton.addEventListener("click", () => checkAnswer(false));
nextButton.addEventListener("click", nextQuestion);
restartButton.addEventListener("click", loadQuestions);

// Start game
loadQuestions();
