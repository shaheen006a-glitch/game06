
let randomNumber = Math.floor(Math.random() * 100) + 1;
let message = document.getElementById('message');

function checkGuess() {
    let guess = document.getElementById('guess').value;
    if (guess == randomNumber) {
        message.innerHTML = "You guessed it!";
    } else if (guess > randomNumber) {
        message.innerHTML = "Too high!";
    } else {
        message.innerHTML = "Too low!";
    }
}
