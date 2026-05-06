let currentA, currentB;
let correctAnswer;
let tries;
let mode;

let stats = {
    correct: 0,
    wrong: 0
};

function startGame(selectedMode) {
    mode = selectedMode;

    document.getElementById("menu").style.display = "none";
    document.getElementById("stats").style.display = "none";
    document.getElementById("game").style.display = "block";

    nextQuestion();
}

function nextQuestion() {
    tries = 3;
    document.getElementById("tries").innerText = tries;
    document.getElementById("result").innerText = "";
    document.getElementById("answer").value = "";

    if (mode === 'all') {
        currentA = rand(2, 9);
    } else {
        currentA = mode;
    }

    currentB = rand(2, 9);
    correctAnswer = currentA * currentB;

    document.getElementById("question").innerText =
        `${currentA} × ${currentB} = ?`;
}

function checkAnswer() {
    let userAnswer = Number(document.getElementById("answer").value);

    if (userAnswer === correctAnswer) {
        stats.correct++;
        document.getElementById("result").innerText = "✅ Правильно!";
        setTimeout(nextQuestion, 1000);
    } else {
        tries--;
        stats.wrong++;
        document.getElementById("tries").innerText = tries;

        if (tries > 0) {
            document.getElementById("result").innerText =
                "❌ Неверно, попробуй ещё";
        } else {
            document.getElementById("result").innerText =
                `❌ Правильный ответ: ${correctAnswer}`;
            setTimeout(nextQuestion, 1500);
        }
    }
}

function showStats() {
    document.getElementById("game").style.display = "none";
    document.getElementById("stats").style.display = "block";

    document.getElementById("statsText").innerText =
        `Правильных: ${stats.correct}, Ошибок: ${stats.wrong}`;
}

function backToMenu() {
    document.getElementById("game").style.display = "none";
    document.getElementById("stats").style.display = "none";
    document.getElementById("menu").style.display = "block";
}

function rand(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}