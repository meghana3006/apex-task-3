// ---------------- QUIZ ----------------

const quizData = [
    {
        question: "Which language is used for styling web pages?",
        answers: ["HTML", "CSS", "Python", "C++"],
        correct: 1
    },
    {
        question: "Which language makes websites interactive?",
        answers: ["Java", "C", "JavaScript", "SQL"],
        correct: 2
    },
    {
        question: "Which tag is used for images in HTML?",
        answers: ["<img>", "<image>", "<pic>", "<src>"],
        correct: 0
    },
    {
        question: "Which property is used to change text color?",
        answers:["font-color","text-color","color","background-color"],
        correct: 2
    },
    {
        question: "How do you write 'Hello' in an alert box?",
        answers: ['alertBox("Hello")','msg("Hello")','alert("Hello")','display("Hello")'],
        correct: 2
    }
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
    const questionEl = document.getElementById("question");
    const answersEl = document.getElementById("answers");

    questionEl.innerText = quizData[currentQuestion].question;
    answersEl.innerHTML = "";

    quizData[currentQuestion].answers.forEach((answer, index) => {
        const btn = document.createElement("button");
        btn.innerText = answer;
        btn.onclick = () => checkAnswer(index);
        answersEl.appendChild(btn);
    });
}

function checkAnswer(index) {
    if (index === quizData[currentQuestion].correct) {
        score++;
    } else {
    }
}

function nextQuestion() {
    currentQuestion++;
    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        document.getElementById("quiz").innerHTML =
            "<h3>Your Score: " + score + "/" + quizData.length + "</h3>";
    }
}

loadQuestion();

// ---------------- CAROUSEL ----------------

const images = [
    "https://picsum.photos/id/1015/600/400",
    "https://picsum.photos/id/1016/600/400",
    "https://picsum.photos/id/1018/600/400"
];

let currentImage = 0;

function showImage() {
    document.getElementById("carousel-image").src = images[currentImage];
}

function nextImage() {
    currentImage = (currentImage + 1) % images.length;
    showImage();
}

function prevImage() {
    currentImage = (currentImage - 1 + images.length) % images.length;
    showImage();
}

// ---------------- API FETCH ----------------

function getJoke() {
    fetch("https://official-joke-api.appspot.com/random_joke")
        .then(response => response.json())
        .then(data => {
            document.getElementById("joke").innerText =
                data.setup + " 😂 " + data.punchline;
        })
        .catch(error => {
            document.getElementById("joke").innerText =
                "Failed to fetch joke.";
        });
}