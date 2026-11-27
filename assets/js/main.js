/* =========================================
   01. CONFIGURATION
========================================= */

const CONFIG = {
    testId: "015",
    title: "Rounded Rectangle — Border Radius",
    storageKey: "freetimezp:roadmap:skill-check-results:v1",
    historyLimit: 20,
};

/* =========================================
   02. ELEMENTS
========================================= */

const elements = {
    startButton: document.querySelector("#start-button"),

    quizSection: document.querySelector("#quiz-section"),
    questionCard: document.querySelector("#question-card"),

    currentQuestion: document.querySelector("#current-question"),
    totalQuestions: document.querySelector("#total-questions"),

    progressFill: document.querySelector("#progress-fill"),
    progressText: document.querySelector("#progress-text"),

    questionCategory: document.querySelector("#question-category"),
    questionText: document.querySelector("#question-text"),

    questionCodeWrap: document.querySelector("#question-code-wrap"),
    questionCode: document.querySelector("#question-code"),

    answersGrid: document.querySelector("#answers-grid"),

    feedbackBox: document.querySelector("#feedback-box"),
    feedbackIcon: document.querySelector("#feedback-icon"),
    feedbackTitle: document.querySelector("#feedback-title"),
    feedbackText: document.querySelector("#feedback-text"),
    feedbackPoints: document.querySelector("#feedback-points"),

    questionHint: document.querySelector("#question-hint"),
    nextButton: document.querySelector("#next-button"),

    resultsSection: document.querySelector("#results-section"),
    resultHeading: document.querySelector("#result-heading"),
    resultMessage: document.querySelector("#result-message"),
    scoreCircle: document.querySelector("#score-circle"),
    scorePercentage: document.querySelector("#score-percentage"),

    correctCount: document.querySelector("#correct-count"),
    incorrectCount: document.querySelector("#incorrect-count"),
    resultTime: document.querySelector("#result-time"),

    restartButton: document.querySelector("#restart-button"),

    reviewList: document.querySelector("#review-list"),
    reviewCount: document.querySelector("#review-count"),

    learningNote: document.querySelector("#learning-note"),
};

/* =========================================
   03. QUIZ STATE
========================================= */

let questions = [];
let answerHistory = [];

let currentIndex = 0;
let correctAnswers = 0;
let incorrectAnswers = 0;

let hasAnswered = false;
let quizStartedAt = 0;

/* =========================================
   04. QUESTION DATABASE
========================================= */

const questionDatabase = [
    {
        category: "BORDER RADIUS BASICS",

        question: "Which CSS property rounds the corners of an element?",

        code: "",

        options: [
            "corner-style",
            "border-radius",
            "border-round",
            "radius-corner",
        ],

        correct: 1,

        explanation:
            "The border-radius property defines the radius of an element's corners. It can create subtle rounded rectangles, pills, circles, and many other shapes.",
    },

    {
        category: "BORDER RADIUS BASICS",

        question: "What does this declaration do?",

        code: "border-radius: 20px;",

        options: [
            "Rounds only the top corners",
            "Adds a 20px border",
            "Rounds all four corners by 20px",
            "Creates a circular element",
        ],

        correct: 2,

        explanation:
            "A single border-radius value is applied to all four corners: top-left, top-right, bottom-right, and bottom-left.",
    },

    {
        category: "BORDER RADIUS BASICS",

        question: "Which declaration removes corner rounding?",

        code: "",

        options: [
            "border-radius: 0;",
            "border-radius: none;",
            "border-radius: normal;",
            "border-radius: unset-radius;",
        ],

        correct: 0,

        explanation:
            "A zero radius creates sharp corners. The value none is not a valid border-radius value.",
    },

    {
        category: "INDIVIDUAL CORNERS",

        question: "Which property controls only the top-left corner?",

        code: "",

        options: [
            "border-top-radius",
            "border-radius-top-left",
            "border-top-left-radius",
            "top-left-border-radius",
        ],

        correct: 2,

        explanation:
            "The individual corner property is border-top-left-radius. Similar properties exist for top-right, bottom-right, and bottom-left.",
    },

    {
        category: "SHORTHAND SYNTAX",

        question:
            "In a four-value border-radius declaration, what is the order?",

        code: "border-radius: 10px 20px 30px 40px;",

        options: [
            "Top, right, bottom, left",
            "Top-left, top-right, bottom-right, bottom-left",
            "Top-left, bottom-left, top-right, bottom-right",
            "Left, top, right, bottom",
        ],

        correct: 1,

        explanation:
            "Four values follow clockwise order, starting at the top-left corner: top-left, top-right, bottom-right, bottom-left.",
    },

    {
        category: "SHORTHAND SYNTAX",

        question: "What is the result of this declaration?",

        code: "border-radius: 10px 30px;",

        options: [
            "All corners receive 10px",
            "Top-left and bottom-right receive 30px",
            "Top-left and bottom-right receive 10px; the other corners receive 30px",
            "Only the top corners are rounded",
        ],

        correct: 2,

        explanation:
            "With two values, the first applies to top-left and bottom-right. The second applies to top-right and bottom-left.",
    },

    {
        category: "SHORTHAND SYNTAX",

        question:
            "What does a three-value border-radius declaration represent?",

        code: "border-radius: 10px 20px 30px;",

        options: [
            "Top-left: 10px, top-right and bottom-left: 20px, bottom-right: 30px",
            "Top: 10px, right: 20px, bottom: 30px",
            "All corners except bottom-left are rounded",
            "Three corners receive 10px, 20px, and 30px in random order",
        ],

        correct: 0,

        explanation:
            "For three values: top-left gets the first, top-right and bottom-left get the second, and bottom-right gets the third.",
    },

    {
        category: "PERCENTAGE VALUES",

        question:
            "What does border-radius: 50% usually create on a square element?",

        code: "width: 120px;\nheight: 120px;\nborder-radius: 50%;",

        options: ["A rounded rectangle", "A circle", "A pill", "A triangle"],

        correct: 1,

        explanation:
            "When width and height are equal, a 50% radius creates a circle. The element must have equal dimensions for a perfect circle.",
    },

    {
        category: "PERCENTAGE VALUES",

        question:
            "What is a likely result of border-radius: 50% on a wide rectangle?",

        code: "width: 240px;\nheight: 100px;\nborder-radius: 50%;",

        options: [
            "A perfect circle",
            "A sharp rectangle",
            "An elliptical or capsule-like shape",
            "The element disappears",
        ],

        correct: 2,

        explanation:
            "Percentages are calculated relative to the element's dimensions. A wide rectangle with 50% rounding becomes an elliptical shape rather than a circle.",
    },

    {
        category: "PILL SHAPES",

        question:
            "Which value is commonly used to create a pill-shaped button?",

        code: "",

        options: [
            "border-radius: 0;",
            "border-radius: 5%;",
            "border-radius: 999px;",
            "border-radius: square;",
        ],

        correct: 2,

        explanation:
            "A very large radius, such as 999px or 50vw, creates fully rounded ends on a typical button. The browser limits the effective radius to fit the shape.",
    },

    {
        category: "ELLIPTICAL RADIUS",

        question: "What does the slash mean in border-radius syntax?",

        code: "border-radius: 40px / 20px;",

        options: [
            "It separates horizontal and vertical radii",
            "It divides the element width",
            "It creates a border",
            "It applies radius only to the left side",
        ],

        correct: 0,

        explanation:
            "The slash separates horizontal radii from vertical radii. This allows you to create elliptical corners instead of circular ones.",
    },

    {
        category: "ELLIPTICAL RADIUS",

        question:
            "Which declaration creates elliptical corner rounding with a horizontal radius of 40px and vertical radius of 20px?",

        code: "",

        options: [
            "border-radius: 40px 20px;",
            "border-radius: 40px / 20px;",
            "border-radius: 20px / 40px;",
            "border-radius: ellipse(40px, 20px);",
        ],

        correct: 1,

        explanation:
            "The value before the slash is the horizontal radius, and the value after the slash is the vertical radius.",
    },

    {
        category: "INDIVIDUAL CORNERS",

        question: "Which declaration rounds only the bottom-right corner?",

        code: "",

        options: [
            "border-bottom-radius: 20px;",
            "border-radius-bottom-right: 20px;",
            "border-bottom-right-radius: 20px;",
            "border-radius: bottom-right 20px;",
        ],

        correct: 2,

        explanation:
            "Use border-bottom-right-radius to target only the bottom-right corner. The other three corners remain unchanged.",
    },

    {
        category: "CSS VALUES",

        question: "Which of these is a valid border-radius value?",

        code: "",

        options: [
            "border-radius: round;",
            "border-radius: 18px;",
            "border-radius: corner(18px);",
            "border-radius: curve;",
        ],

        correct: 1,

        explanation:
            "Length values such as px, rem, and em are valid, as are percentages and certain global CSS keywords. round and curve are not valid values here.",
    },

    {
        category: "CSS VALUES",

        question: "Can border-radius use percentages?",

        code: "border-radius: 25%;",

        options: [
            "No, only pixels are allowed",
            "Yes, percentages are supported",
            "Only on images",
            "Only when using flexbox",
        ],

        correct: 1,

        explanation:
            "Percentages are valid border-radius values. They are calculated relative to the element's dimensions, making them useful for responsive shapes.",
    },

    {
        category: "PRACTICAL CSS",

        question:
            "You want a card with a 16px radius on every corner. Which is the cleanest declaration?",

        code: "",

        options: [
            "border-radius: 16px;",
            "border-radius: 16px 0;",
            "border-radius: 16%;",
            "border-corner: 16px;",
        ],

        correct: 0,

        explanation:
            "A single value is the simplest shorthand when all four corners share the same radius.",
    },

    {
        category: "PRACTICAL CSS",

        question:
            "Which CSS property is used to create a circle from a square image?",

        code: ".avatar {\n    width: 100px;\n    height: 100px;\n    /* your CSS */\n}",

        options: [
            "border-radius: 10px;",
            "border-radius: 50%;",
            "border: circle;",
            "shape: round;",
        ],

        correct: 1,

        explanation:
            "A 50% radius turns a square image into a circle. For the image itself to appear cropped inside the circle, use object-fit: cover as well.",
    },

    {
        category: "PRACTICAL CSS",

        question:
            "What happens when border-radius is larger than the available corner space?",

        code: "width: 100px;\nheight: 60px;\nborder-radius: 100px;",

        options: [
            "The browser automatically adjusts the radii to avoid overlap",
            "The element becomes invalid",
            "The border-radius is ignored completely",
            "The element changes to a circle",
        ],

        correct: 0,

        explanation:
            "CSS browsers proportionally reduce overlapping corner radii when necessary so that they fit within the element's dimensions.",
    },

    {
        category: "CSS KNOWLEDGE",

        question:
            "Which property creates rounded corners on an element's background and border?",

        code: "",

        options: [
            "outline-radius",
            "corner-shape",
            "border-radius",
            "background-radius",
        ],

        correct: 2,

        explanation:
            "border-radius clips the element's background and border to the rounded shape. It can also affect how the border edge is drawn.",
    },

    {
        category: "CSS CHALLENGE",

        question:
            "Which declaration creates a shape with a 10px top-left radius, 20px top-right radius, 30px bottom-right radius, and 40px bottom-left radius?",

        code: "",

        options: [
            "border-radius: 10px 20px 30px 40px;",
            "border-radius: 40px 30px 20px 10px;",
            "border-radius: 10px / 20px / 30px / 40px;",
            "border-radius: 10px 30px 20px 40px;",
        ],

        correct: 0,

        explanation:
            "Four values follow the clockwise order: top-left, top-right, bottom-right, bottom-left. The first declaration matches the requested corner values.",
    },
];

/* =========================================
   05. SHUFFLE ARRAY
========================================= */

function shuffleArray(array) {
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
}

/* =========================================
   06. PREPARE QUESTIONS
========================================= */

function prepareQuestions() {
    questions = shuffleArray(questionDatabase).map((question) => {
        const options = question.options.map((option, index) => ({
            text: option,
            isCorrect: index === question.correct,
        }));

        return {
            ...question,
            options: shuffleArray(options),
        };
    });
}

/* =========================================
   07. START QUIZ
========================================= */

function startQuiz() {
    currentIndex = 0;
    correctAnswers = 0;
    incorrectAnswers = 0;

    hasAnswered = false;
    answerHistory = [];

    quizStartedAt = Date.now();

    prepareQuestions();

    elements.resultsSection.classList.add("hidden");
    elements.quizSection.classList.remove("hidden");

    elements.startButton.classList.add("hidden");
    elements.learningNote.classList.add("hidden");

    elements.quizSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
    });

    renderQuestion();
}

/* =========================================
   08. RENDER QUESTION
========================================= */

function renderQuestion() {
    const question = questions[currentIndex];

    if (!question) return;

    hasAnswered = false;

    // Clear previous transition states.
    elements.questionCard.classList.remove("question-exit", "question-enter");

    // Question counter.
    elements.currentQuestion.textContent = String(currentIndex + 1).padStart(
        2,
        "0",
    );

    elements.totalQuestions.textContent = questions.length;

    // Progress.
    const progress = (currentIndex / questions.length) * 100;

    elements.progressFill.style.width = `${progress}%`;
    elements.progressText.textContent = `${Math.round(progress)}% completed`;

    // Question content.
    elements.questionCategory.textContent = question.category;
    elements.questionText.textContent = question.question;

    // Optional code snippet.
    if (question.code) {
        elements.questionCodeWrap.classList.remove("hidden");
        elements.questionCode.textContent = question.code;
    } else {
        elements.questionCodeWrap.classList.add("hidden");
        elements.questionCode.textContent = "";
    }

    // Reset feedback.
    elements.feedbackBox.classList.add("hidden");
    elements.feedbackBox.classList.remove("is-correct", "is-incorrect");

    elements.feedbackIcon.textContent = "✓";
    elements.feedbackTitle.textContent = "";
    elements.feedbackText.textContent = "";
    elements.feedbackPoints.textContent = "";

    // Reset footer.
    elements.questionHint.textContent = "Select the best answer";
    elements.nextButton.disabled = true;

    elements.nextButton.querySelector("span:first-child").textContent =
        currentIndex === questions.length - 1 ? "See results" : "Next question";

    // Render answer options.
    renderAnswers(question);

    // Replay entrance animation.
    elements.questionCard.style.animation = "none";

    void elements.questionCard.offsetWidth;

    elements.questionCard.style.animation = "";
    elements.questionCard.classList.add("question-enter");

    // Focus question heading for accessibility.
    elements.questionText.setAttribute("tabindex", "-1");
    elements.questionText.focus({ preventScroll: true });
}

/* =========================================
   09. RENDER ANSWERS
========================================= */

function renderAnswers(question) {
    elements.answersGrid.innerHTML = "";

    const letters = ["A", "B", "C", "D"];

    question.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "answer-option";

        button.dataset.index = index;

        button.innerHTML = `
            <span class="answer-letter">${letters[index]}</span>
            <span class="answer-text"></span>
        `;

        button.querySelector(".answer-text").textContent = option.text;

        button.addEventListener("click", () => {
            selectAnswer(index);
        });

        elements.answersGrid.appendChild(button);
    });
}

/* =========================================
   10. SELECT ANSWER
========================================= */

function selectAnswer(selectedIndex) {
    if (hasAnswered) return;

    const question = questions[currentIndex];

    const selectedOption = question.options[selectedIndex];

    const correctIndex = question.options.findIndex(
        (option) => option.isCorrect,
    );

    const isCorrect = selectedOption.isCorrect;

    hasAnswered = true;

    if (isCorrect) {
        correctAnswers++;
    } else {
        incorrectAnswers++;
    }

    // Save answer for review.
    answerHistory.push({
        question,
        selectedIndex,
        correctIndex,
        isCorrect,
    });

    // Disable all answer buttons.
    const answerButtons = [
        ...elements.answersGrid.querySelectorAll(".answer-option"),
    ];

    answerButtons.forEach((button, index) => {
        button.disabled = true;

        if (index === correctIndex) {
            button.classList.add("correct");
        }

        if (index === selectedIndex) {
            button.classList.add("selected");

            if (!isCorrect) {
                button.classList.add("incorrect");
            }
        }
    });

    // Show explanation.
    showFeedback(question, isCorrect);

    // Update progress.
    const progress = ((currentIndex + 1) / questions.length) * 100;

    elements.progressFill.style.width = `${progress}%`;
    elements.progressText.textContent = `${Math.round(progress)}% completed`;

    elements.questionHint.textContent = isCorrect
        ? "Great work! You got it right."
        : "Keep learning — review the explanation.";

    elements.nextButton.disabled = false;
}

/* =========================================
   11. SHOW FEEDBACK
========================================= */

function showFeedback(question, isCorrect) {
    elements.feedbackBox.classList.remove("hidden");

    elements.feedbackBox.classList.toggle("is-correct", isCorrect);

    elements.feedbackBox.classList.toggle("is-incorrect", !isCorrect);

    elements.feedbackIcon.textContent = isCorrect ? "✓" : "!";
    elements.feedbackTitle.textContent = isCorrect
        ? "Correct answer!"
        : "Not quite — let's learn.";

    elements.feedbackText.textContent = question.explanation;

    elements.feedbackPoints.textContent = isCorrect ? "+1" : "0";
}

/* =========================================
   12. NEXT QUESTION
========================================= */

async function nextQuestion() {
    if (!hasAnswered || elements.nextButton.disabled) return;

    elements.nextButton.disabled = true;

    elements.questionCard.classList.remove("question-enter");
    elements.questionCard.classList.add("question-exit");

    await new Promise((resolve) => {
        window.setTimeout(resolve, 200);
    });

    currentIndex++;

    if (currentIndex < questions.length) {
        renderQuestion();
    } else {
        finishQuiz();
    }
}

/* =========================================
   13. FORMAT TIME
========================================= */

function formatTime(milliseconds) {
    const totalSeconds = Math.floor(milliseconds / 1000);

    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

/* =========================================
   14. RESULTS MESSAGE
========================================= */

function getResultMessage(percentage) {
    if (percentage === 100) {
        return {
            heading: "Perfectly rounded!",
            message: "Excellent! You've mastered border-radius variations.",
        };
    }

    if (percentage >= 80) {
        return {
            heading: "Beautiful curves!",
            message: "You have a strong understanding of CSS border-radius.",
        };
    }

    if (percentage >= 60) {
        return {
            heading: "Taking shape!",
            message:
                "Good progress. Review a few concepts and keep experimenting.",
        };
    }

    if (percentage >= 40) {
        return {
            heading: "Getting there!",
            message:
                "You're learning the basics. Review the explanations and try again.",
        };
    }

    return {
        heading: "Every shape starts somewhere!",
        message: "Take your time, study the examples, and give it another try.",
    };
}

/* =========================================
   15. SAVE RESULTS TO LOCAL STORAGE
========================================= */

function saveResults(result) {
    try {
        const storedData = JSON.parse(
            localStorage.getItem(CONFIG.storageKey) || "{}",
        );

        const data =
            storedData && typeof storedData === "object" ? storedData : {};

        if (!data.tests || typeof data.tests !== "object") {
            data.tests = {};
        }

        const previous = data.tests[CONFIG.testId] || {
            attempts: 0,
            latest: null,
            best: null,
            history: [],
        };

        const history = Array.isArray(previous.history) ? previous.history : [];

        const bestPercentage = previous.best?.percentage ?? -1;

        const nextBest =
            result.percentage > bestPercentage
                ? result
                : previous.best || result;

        const nextHistory = [...history, result].slice(-CONFIG.historyLimit);

        data.schemaVersion = 1;
        data.updatedAt = result.completedAt;

        data.tests[CONFIG.testId] = {
            attempts: (previous.attempts || 0) + 1,
            latest: result,
            best: nextBest,
            history: nextHistory,
        };

        localStorage.setItem(CONFIG.storageKey, JSON.stringify(data));
    } catch (error) {
        console.error("Unable to save quiz results:", error);
    }
}

/* =========================================
   16. FINISH QUIZ
========================================= */

function finishQuiz() {
    const completedAt = new Date().toISOString();

    const duration = Date.now() - quizStartedAt;

    const percentage = Math.round((correctAnswers / questions.length) * 100);

    const result = {
        score: correctAnswers,
        total: questions.length,
        percentage,
        duration,
        completedAt,
    };

    const message = getResultMessage(percentage);

    // Update result screen.
    elements.resultHeading.textContent = message.heading;
    elements.resultMessage.textContent = message.message;

    elements.scorePercentage.textContent = `${percentage}%`;

    elements.correctCount.textContent = correctAnswers;
    elements.incorrectCount.textContent = incorrectAnswers;

    elements.resultTime.textContent = formatTime(duration);

    // Animate score circle.
    const degrees = (percentage / 100) * 360;

    elements.scoreCircle.style.background = `
        conic-gradient(
            var(--purple) 0deg,
            var(--pink) ${degrees}deg,
            var(--surface-light) ${degrees}deg,
            var(--surface-light) 360deg
        )
    `;

    // Save roadmap-compatible result.
    saveResults(result);

    // Build answer review.
    renderReview();

    // Update progress.
    elements.progressFill.style.width = "100%";
    elements.progressText.textContent = "100% completed";

    // Switch screens.
    elements.quizSection.classList.add("hidden");
    elements.resultsSection.classList.remove("hidden");

    elements.resultsSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
    });
}

/* =========================================
   17. RENDER ANSWER REVIEW
========================================= */

function renderReview() {
    elements.reviewList.innerHTML = "";

    elements.reviewCount.textContent = `${answerHistory.length} questions`;

    answerHistory.forEach((entry, index) => {
        const { question, selectedIndex, correctIndex, isCorrect } = entry;

        const item = document.createElement("article");

        item.className = `review-item ${
            isCorrect ? "is-correct" : "is-incorrect"
        }`;

        const selectedAnswer = question.options[selectedIndex].text;
        const correctAnswer = question.options[correctIndex].text;

        const status = isCorrect ? "✓" : "✕";

        const answerDetails = isCorrect
            ? `<strong>Your answer:</strong> ${selectedAnswer}`
            : `<strong>Your answer:</strong> ${selectedAnswer}<br>
               <strong>Correct answer:</strong> ${correctAnswer}`;

        item.innerHTML = `
            <div class="review-top">
                <span class="review-status">${status}</span>

                <div class="review-question">
                    <span class="review-category">
                        ${String(index + 1).padStart(2, "0")} / ${question.category}
                    </span>

                    ${escapeHTML(question.question)}
                </div>
            </div>

            <div class="review-answer">
                ${answerDetails}
                <br>
                <strong>Why:</strong> ${escapeHTML(question.explanation)}
            </div>
        `;

        elements.reviewList.appendChild(item);
    });
}

/* =========================================
   18. ESCAPE HTML
========================================= */

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (character) => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;",
        };

        return entities[character];
    });
}

/* =========================================
   19. RESTART QUIZ
========================================= */

function restartQuiz() {
    currentIndex = 0;
    correctAnswers = 0;
    incorrectAnswers = 0;

    hasAnswered = false;
    answerHistory = [];

    quizStartedAt = Date.now();

    // Clear previous transitions.
    elements.questionCard.classList.remove("question-exit", "question-enter");

    elements.questionCard.style.animation = "none";

    // Clear previous review.
    elements.reviewList.innerHTML = "";
    elements.reviewCount.textContent = "0 questions";

    // Reset progress.
    elements.progressFill.style.width = "0%";
    elements.progressText.textContent = "0% completed";

    // Reset result score.
    elements.scorePercentage.textContent = "0%";

    elements.scoreCircle.style.background = "var(--surface-light)";

    // Prepare a new randomized test.
    prepareQuestions();

    // Switch screens.
    elements.resultsSection.classList.add("hidden");
    elements.quizSection.classList.remove("hidden");

    elements.learningNote.classList.add("hidden");

    // Render first question.
    renderQuestion();

    // Scroll and focus.
    elements.quizSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
    });

    elements.questionText.setAttribute("tabindex", "-1");
    elements.questionText.focus({ preventScroll: true });
}

/* =========================================
   20. KEYBOARD CONTROLS
========================================= */

document.addEventListener("keydown", (event) => {
    if (elements.quizSection.classList.contains("hidden")) {
        return;
    }

    if (hasAnswered) return;

    // Do not intercept typing in form fields.
    if (
        event.target.matches("input, textarea, select") ||
        event.target.isContentEditable
    ) {
        return;
    }

    const keyIndex = Number(event.key) - 1;

    if (keyIndex >= 0 && keyIndex < 4) {
        const button =
            elements.answersGrid.querySelectorAll(".answer-option")[keyIndex];

        button?.click();
    }
});

/* =========================================
   21. EVENT LISTENERS
========================================= */

elements.startButton.addEventListener("click", startQuiz);

elements.nextButton.addEventListener("click", nextQuestion);

elements.restartButton.addEventListener("click", restartQuiz);

/* =========================================
   22. INITIALIZE
========================================= */

elements.totalQuestions.textContent = questionDatabase.length;
