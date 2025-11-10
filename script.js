$(document).ready(function () {

    const words = [
        { word: "apple", translation: "яблуко" },
        { word: "sun", translation: "сонце" },
        { word: "dog", translation: "собака" },
        { word: "book", translation: "книга" },
        { word: "car", translation: "автомобіль" },
        { word: "water", translation: "вода" },
        { word: "house", translation: "будинок" },
        { word: "tree", translation: "дерево" },
        { word: "friend", translation: "друг" },
        { word: "music", translation: "музика" },
        { word: "computer", translation: "комп'ютер" },
        { word: "school", translation: "школа" },
        { word: "chair", translation: "стілець" },
        { word: "phone", translation: "телефон" },
        { word: "window", translation: "вікно" }
    ];

    let currentIndex = 0;
    let correctCount = 0;
    let wrongCount = 0;
    let shuffled = [];
    let maxWords = 10;

    let level = prompt("Виберіть рівень складності: easy, medium, hard", "easy");
    if (level === "easy") maxWords = 5;
    else if (level === "medium") maxWords = 10;
    else maxWords = 15;

    function shuffle(array) {
        return array.sort(() => Math.random() - 0.5);
    }

    function startGame() {
        shuffled = shuffle([...words]).slice(0, maxWords);
        currentIndex = 0;
        correctCount = 0;
        wrongCount = 0;
        showWord();
        updateStats();
        $("#game").show(); 
    }

    function showWord() {
        if (currentIndex >= shuffled.length) {
            showResult();
            return;
        }
        const currentWord = shuffled[currentIndex];
        $("#word").text(currentWord.word);
        $("#translation").val("").focus();
        updateStats();
    }

    function checkAnswer() {
        const userInput = $("#translation").val().trim().toLowerCase();
        const correctAnswer = shuffled[currentIndex].translation.toLowerCase();

        if (!userInput) {
            $("#feedback").text("⚠️ Введіть переклад!").css("color", "orange");
            return;
        }

        if (userInput === correctAnswer) {
            correctCount++;
            $("#feedback").text("✅ Правильно!").css("color", "green");
        } else {
            wrongCount++;
            $("#feedback").text(`❌ Неправильно! Правильна відповідь: ${correctAnswer}`).css("color", "red");
        }

        currentIndex++;
        updateStats();

        setTimeout(() => {
            $("#feedback").text("");
            showWord();
        }, 1000);
    }

    function updateStats() {
        $("#step").text(`${Math.min(currentIndex + 1, shuffled.length)} / ${shuffled.length}`);
        $("#correct").text(correctCount);
        $("#wrong").text(wrongCount);
    }

    function showResult() {
        const knowledgeLevel = getLevel(correctCount, shuffled.length);
        $("#modal-text").html(`
            <p>Вірних відповідей: <b>${correctCount}</b></p>
            <p>Невірних відповідей: <b>${wrongCount}</b></p>
            <p>Рівень знань: <b>${knowledgeLevel}</b></p>
        `);
        $("#resultModal").fadeIn(300).css("display", "flex");
    }

    function getLevel(correct, total) {
        const percent = (correct / total) * 100;
        if (percent >= 90) return "Advanced";
        if (percent >= 70) return "Intermediate";
        if (percent >= 40) return "Beginner";
        return "Новачок";
    }

    $("#checkBtn").on("click", checkAnswer);
    $("#translation").on("keypress", function (e) {
        if (e.which === 13) checkAnswer();
    });

    $("#restartBtn").on("click", function () {
        $("#resultModal").fadeOut(300);
        startGame(); 
    });

    startGame();

});
