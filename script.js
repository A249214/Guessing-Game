const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let secretLetter = alphabet[Math.floor(Math.random() * alphabet.length)];

function checkGuess() {
    let userInput = document.getElementById("guessInput").value.toUpperCase();
    let message = document.getElementById("message");
    
    if (!alphabet.includes(userInput)) {
        message.innerHTML = "Please type a letter (A-Z)!";
        return;
    }

    if (userInput === secretLetter) {
        // If you are correct
        message.innerHTML = `🎉 Correct! The letter is ${secretLetter}!`;
        message.style.color = "green";
        document.getElementById("resetBtn").style.display = "block";
    } else {
        // If you are wrong, show the correct letter immediately
        message.innerHTML = `❌ Wrong! The correct letter was ${secretLetter}.`;
        message.style.color = "red";
        document.getElementById("resetBtn").style.display = "block";
    }
}

function resetGame() {
    secretLetter = alphabet[Math.floor(Math.random() * alphabet.length)];
    document.getElementById("message").innerHTML = "";
    document.getElementById("guessInput").value = "";
    document.getElementById("resetBtn").style.display = "none";
}