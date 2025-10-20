// Greeting message.
console.log("Let's play Rock, Paper, Scissors!");

// Variables
const resultsMessage = document.getElementById("resultsTextMessage");
const humanScoreDiv = document.getElementById("humanScore");
const computerScoreDiv = document.getElementById("computerScore");

let humanScore = 0;
const hscoreCount = document.getElementById("hscore");
let computerScore = 0;
const cscoreCount = document.getElementById("cscore");

let gameRound = 0;

// Computer choice
function getComputerChoice() {
    let computerChoice = "";
    let randomNumber = Math.floor(Math.random() * (3 - 1 + 1) + 1);

    if (randomNumber === 1) {
        computerChoice = "rock";
    } else if (randomNumber === 2) {
        computerChoice = "paper";
    } else {
        computerChoice = "scissors";
    }

    return computerChoice;
}

function playGame() {
    // Scores
    let humanScore = 0;
    let computerScore = 0;

    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    
    // Play 5 rounds
    /* for (let i = 0; i < 5; i++) {
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();

        playRound(humanSelection, computerSelection);
    } */

    // Winner
    if (humanScore > computerScore) {
        console.log("You win the game!");
    } else if (humanScore < computerScore) {
        console.log("You lose the game!");
    } else {
        console.log("The game is a tie!");
    }
}

// Play a round of the game.
function playRound(humanChoice, computerChoice) {
    // Tie
    if (humanChoice === computerChoice) {
        resultsMessage.textContent = "It's a tie!";
    }

    // Rock
    if (humanChoice === "rock") {
        if (computerChoice === "paper") {
            resultsMessage.textContent = "You lose! Paper beats rock.";
            computerScore++;
            cscoreCount.textContent = computerScore;
        }
        if (computerChoice === "scissors") {
            resultsMessage.textContent = "You win! Rock beats scissors.";
            humanScore++;
            hscoreCount.textContent = humanScore;
        }
    }

    // Paper
    if (humanChoice === "paper") {
        if (computerChoice === "rock") {
            resultsMessage.textContent = "You win! Paper beats rock.";
            humanScore++;
            hscoreCount.textContent = humanScore;
        }
        if (computerChoice === "scissors") {
            resultsMessage.textContent = "You lose! Scissors beats paper.";
            computerScore++;
            cscoreCount.textContent = computerScore;
        }
    }

    // Scissors
    if (humanChoice === "scissors") {
        if (computerChoice === "rock") {
            resultsMessage.textContent = "You lose! Rock beats scissors.";
            computerScore++;
            cscoreCount.textContent = computerScore;
        }
        if (computerChoice === "paper") {
            resultsMessage.textContent = "You win! Scissors beats paper.";
            humanScore++;
            hscoreCount.textContent = humanScore;
        }
    }

    gameRound++;
}

// Player choice; print who the winner of the round is.
document.querySelectorAll("button").forEach((button => {
    button.addEventListener("click", e => {
        humanChoice = e.target.textContent.toLowerCase();
        playRound(humanChoice, getComputerChoice());

        if (humanScore >= 5 || computerScore >= 5) {
            if (humanScore > computerScore) {
                humanScoreDiv.classList.add("winner");
                computerScoreDiv.classList.add("loser");

                resultsMessage.textContent = "Human wins!"

                document.querySelectorAll("button").forEach(button => {
                    button.disabled = true;
                })
            } else {
                computerScoreDiv.classList.add("winner");
                humanScoreDiv.classList.add("loser");

                resultsMessage.textContent = "Computer wins!"

                document.querySelectorAll("button").forEach(button => {
                    button.disabled = true;
                })
            }

            disableButtons();
        }
    });
}));

