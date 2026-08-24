/*
    =====================================
    BISMA BIRTHDAY WEBSITE
    =====================================
*/


// =====================================
// QUESTIONS
// =====================================

const questions = [

    {
        question: "Who is the prettiest girl in the world? 👀",

        options: [
            "Bisma ❤️",
            "Bisma 😌",
            "Bisma 👑",
            "Aafiya 😏"
        ],

        correct: [0, 1, 2]
    },


    {
        question: "Who does Shanawaz love the most? ❤️",

        options: [
            "Bisma ❤️",
            "Bisma 😌",
            "Bisma 👑",
            "Hena 💀"
        ],

        correct: [0, 1, 2]
    },


    {
        question: "Who does Bisma love the most? 😂",

        options: [
            "Salar",
            "Shanawaz ❤️",
            "Salman Khan",
            "Shah Rukh Khan"
        ],

        correct: [1]
    }

];


// =====================================
// VARIABLES
// =====================================

let currentQuestion = 0;



function startQuiz() {

    document
        .getElementById("birthdayPage")
        .classList.remove("active");

    document
        .getElementById("quizPage")
        .classList.add("active");

    showQuestion();
}


// =====================================
// SHOW QUESTION
// =====================================

function showQuestion() {

    const question = questions[currentQuestion];

    document.getElementById("questionNumber")
        .textContent = currentQuestion + 1;

    document.getElementById("question")
        .textContent = question.question;


    const optionsContainer =
        document.getElementById("options");

    optionsContainer.innerHTML = "";


    document.getElementById("wrongMessage")
        .textContent = "";


    question.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.textContent = option;

        button.classList.add("option-button");

        button.onclick = function () {

            checkAnswer(index);

        };

        optionsContainer.appendChild(button);

    });

}


// =====================================
// CHECK ANSWER
// =====================================

function checkAnswer(selectedIndex) {

    const question = questions[currentQuestion];

    const isCorrect =
        question.correct.includes(selectedIndex);


    if (isCorrect) {

        // Correct answer

        currentQuestion++;


        if (currentQuestion >= questions.length) {

            showFinalPage();

        } else {

            showQuestion();

        }

    }

    else {

        // Wrong answer

        playNai();

        const message =
            document.getElementById("wrongMessage");

        message.textContent =
            "NAIII 😭😂 Try again...";


        // Small screen shake

        document.body.classList.add("shake");

        setTimeout(() => {

            document.body.classList.remove("shake");

        }, 400);

    }

}



function playNai() {

    const sound =
        document.getElementById("naiSound");

    sound.currentTime = 0;

    sound.play().catch(() => {

        console.log(
            "Browser blocked automatic audio."
        );

    });

}


// =====================================
// FINAL PAGE
// =====================================

function showFinalPage() {

    document
        .getElementById("quizPage")
        .classList.remove("active");

    document
        .getElementById("finalPage")
        .classList.add("active");


    // Confetti

    createConfetti();

}


// =====================================
// SIMPLE CONFETTI
// =====================================

function createConfetti() {

    for (let i = 0; i < 40; i++) {

        const heart =
            document.createElement("div");

        heart.textContent = "❤️";

        heart.style.position = "fixed";

        heart.style.left =
            Math.random() * 100 + "%";

        heart.style.top = "-20px";

        heart.style.fontSize =
            (15 + Math.random() * 20) + "px";

        heart.style.zIndex = "9999";

        document.body.appendChild(heart);


        const duration =
            2000 + Math.random() * 3000;


        heart.animate(

            [
                {
                    transform: "translateY(0) rotate(0deg)"
                },

                {
                    transform:
                        `translateY(110vh) rotate(360deg)`
                }
            ],

            {
                duration: duration,
                easing: "linear"
            }

        );


        setTimeout(() => {

            heart.remove();

        }, duration);

    }

}