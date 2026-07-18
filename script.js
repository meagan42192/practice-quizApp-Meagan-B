// Question data
const questions = [
    {
        question: "What does HTML stand for?",
        choices: [
            "HyperText Markup Language",
            "HighText Machine Language",
            "Hyper Transfer Markup Language",
            "Home Tool Markup Language"
        ],
        correctAnswer: 0
    },
    {
        question: "Which HTML element is used to create a hyperlink?",
        choices: [
            "<link>",
            "<a>",
            "<href>",
            "<url>"
        ],
        correctAnswer: 1
    }
];


// Get HTML elements
const questionElement = document.getElementById("question");
const buttons = document.querySelectorAll(".answer-btn");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("next-btn");


// Keep track of current question
let currentQuestion = 0;


// Display question
function displayQuestion() {

    // Show question text
    questionElement.textContent = questions[currentQuestion].question;


    // Show answer choices
    buttons.forEach((button, index) => {
        button.textContent = questions[currentQuestion].choices[index];

        // Enable buttons again
        button.disabled = false;
    });


    // Clear old feedback
    feedback.textContent = "";
}


// Check answer when clicked
buttons.forEach((button, index) => {

    button.addEventListener("click", () => {

        if (index === questions[currentQuestion].correctAnswer) {
            feedback.textContent = "Correct!";
        } else {
            feedback.textContent = "Incorrect!";
        }


        // Disable buttons after answer
        buttons.forEach((button) => {
            button.disabled = true;
        });

    });

});


// Next Question button
nextButton.addEventListener("click", () => {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        displayQuestion();

    } else {

        questionElement.textContent = "Quiz Complete!";
        buttons.forEach(button => button.style.display = "none");
        nextButton.style.display = "none";

    }

});


// Load first question when page opens
displayQuestion();