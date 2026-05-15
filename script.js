const words = ["MANZANA", "PLATANO", "FRESA", "PERA", "NARANJA", "SANDIA", "UVA", "KIWI"];
const hangmanStates = [
  `    +---+
    |   |
    O   |
   /|\  |
   / \  |
        |
=========`,
  `    +---+
    |   |
    O   |
   /|\  |
   /    |
        |
=========`,
  `    +---+
    |   |
    O   |
   /|\  |
        |
        |
=========`,
  `    +---+
    |   |
    O   |
   /|   |
        |
        |
=========`,
  `    +---+
    |   |
    O   |
   /|\  |
        |
        |
=========`,
  `    +---+
    |   |
    O   |
    |   |
        |
        |
=========`,
  `    +---+
    |   |
    O   |
        |
        |
        |
=========`,
  `    +---+
    |   |
        |
        |
        |
        |
=========`
];

const monitoEl = document.getElementById("monito");
const livesEl = document.getElementById("lives");
const wordEl = document.getElementById("word");
const lettersEl = document.getElementById("letters");
const messageEl = document.getElementById("message");
const restartButton = document.getElementById("restart");

let chosenWord = "";
let guessedLetters = [];
let wrongLetters = [];
let lives = 7;
let gameOver = false;

function randomWord() {
  return words[Math.floor(Math.random() * words.length)];
}

function initGame() {
  chosenWord = randomWord();
  guessedLetters = [];
  wrongLetters = [];
  lives = 7;
  gameOver = false;
  messageEl.textContent = "Haz clic en una letra para jugar.";
  renderLetters();
  updateDisplay();
}

function renderLetters() {
  lettersEl.innerHTML = "";
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  for (const letter of alphabet) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "letter-button";
    button.textContent = letter;
    button.addEventListener("click", () => chooseLetter(letter, button));
    lettersEl.appendChild(button);
  }
}

function chooseLetter(letter, button) {
  if (gameOver || button.disabled) return;

  button.disabled = true;

  if (chosenWord.includes(letter)) {
    guessedLetters.push(letter);
    messageEl.textContent = `¡Bien! La palabra contiene la letra ${letter}.`;
  } else {
    wrongLetters.push(letter);
    lives -= 1;
    messageEl.textContent = `No contiene la letra ${letter}. Te quedan ${lives} vidas.`;
  }

  updateDisplay();
}

function updateDisplay() {
  monitoEl.textContent = hangmanStates[lives];
  livesEl.textContent = `Vidas: ${lives}`;
  wordEl.textContent = chosenWord
    .split("")
    .map((letter) => (guessedLetters.includes(letter) ? letter : "_") )
    .join(" ");

  if (isWinner()) {
    endGame(`¡Ganaste! La palabra es ${chosenWord}.`);
    return;
  }

  if (lives === 0) {
    endGame(`Perdiste. La palabra era ${chosenWord}.`);
  }
}

function isWinner() {
  return chosenWord.split("").every((letter) => guessedLetters.includes(letter));
}

function endGame(text) {
  gameOver = true;
  messageEl.textContent = text;
  const buttons = document.querySelectorAll(".letter-button");
  buttons.forEach((button) => (button.disabled = true));
}

restartButton.addEventListener("click", initGame);
initGame();
