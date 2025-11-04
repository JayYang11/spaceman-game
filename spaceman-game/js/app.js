var generatedWord = "";
var pickedLetters = [];
var errors = 0;
var gameOver = false;

var wordSpot = document.getElementById("showWord");
var buttonSpot = document.getElementById("letterButtons");
var resultSpot = document.getElementById("result");
var newGameBtn = document.getElementById("newGame");
var wrongSpot = document.getElementById("wrongNum");
var letterSpot = document.getElementById("letterNum");
var statusSpot = document.getElementById("gameStatus");

function start() {
    var num = Math.floor(Math.random() * wordList.length);
    generatedWord = wordList[num];
    
    pickedLetters = [];
    errors = 0;
    gameOver = false;
    
    resultSpot.innerHTML = "";
    resultSpot.style.color = "black";
    
updateWord();
    makeButtons();
updateCount();
    updateStatus();
}

function updateWord() {
    var display = "";
    for (var i = 0; i < generatedWord.length; i++) {
        var char = generatedWord[i];
        if (pickedLetters.indexOf(char) > -1) {
            display = display + char + " ";
        } else {
            display = display + "_ ";
        }
    }
    wordSpot.innerHTML = display;
}

function makeButtons() {
    buttonSpot.innerHTML = "";
    var allLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    
    for (var i = 0; i < allLetters.length; i++) {
        var letter = allLetters[i];
        var btn = document.createElement("button");
        btn.innerHTML = letter;
        btn.className = "letter";
        
        if (pickedLetters.indexOf(letter) > -1) {
            btn.disabled = true;
        }
        
        btn.onclick = function() {
    var clickedLetter = this.innerHTML;
            if (!gameOver) {
        pickedLetters.push(clickedLetter);
                if (generatedWord.indexOf(clickedLetter) == -1) {
            errors++;
                    updateStatus();
            checkLose();
        }
                updateWord();
        makeButtons();
                updateCount();
        checkWin();
    }
};
        
        buttonSpot.appendChild(btn);
    }
}

function updateCount() {
    wrongSpot.innerHTML = errors;
letterSpot.innerHTML = pickedLetters.length;
}

function updateStatus() {
    var messages = [
        "Spaceman is safe",
        "One wrong",
        "Two wrong", 
        "Three wrong",
        "Four wrong",
        "Five wrong",
        "Game over"
    ];
    statusSpot.innerHTML = messages[errors];
}

function checkWin() {
    var won = true;
    for (var i = 0; i < generatedWord.length; i++) {
        if (pickedLetters.indexOf(generatedWord[i]) == -1) {
            won = false;
        }
    }
    if (won) {
        gameOver = true;
        resultSpot.innerHTML = "You won!";
        resultSpot.style.color = "green";
    }
}

function checkLose() {
    if (errors >= 6) {
        gameOver = true;
        resultSpot.innerHTML = "Word was: " + generatedWord;
        resultSpot.style.color = "red";
        var fullWord = "";
        for (var i = 0; i < generatedWord.length; i++) {
            fullWord = fullWord + generatedWord[i] + " ";
        }
        wordSpot.innerHTML = fullWord;
    }
}

newGameBtn.onclick = start;

start();