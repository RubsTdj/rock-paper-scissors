const step1 = document.querySelector('.step1')
const step2 = document.querySelector('.step2')

const choicePlayer = document.querySelector('div.design-versus')
const rock = document.querySelector('.rock')
const paper = document.querySelector('.paper')
const scissors = document.querySelector('.scissors')

const rockPaperScissors = []
rockPaperScissors.push(rock, paper, scissors)

const scoreBox = document.querySelector('.score .number')

const win = document.querySelector('.win')
const lose = document.querySelector('.lose')

const btnPlayAgain = document.querySelector('.btn-play')
const btnRules = document.querySelector('.btn-rules')

const imgPlayer = document.createElement("img")
const imgComputer = document.createElement("img")

let player1;
let player2;
let score = parseInt(localStorage.getItem('rps_score')) || 0;

// Afficher le score sauvegardé au chargement
scoreBox.textContent = score;


// PLAYER 1

for (let i = 0; i < rockPaperScissors.length; i++) {
    const element = rockPaperScissors[i];

    element.addEventListener('click', () => {
        step1.style.display = 'none';
        step2.style.display = 'flex';

        if (element === rock) {
            choicePlayer.classList.add('rock')
            imgPlayer.src = "images/icon-rock.svg"
            player1 = "rock"
        } else if (element === paper) {
            choicePlayer.classList.add('paper')
            imgPlayer.src = "images/icon-paper.svg"
            player1 = "paper"
        } else {
            choicePlayer.classList.add('scissors')
            imgPlayer.src = "images/icon-scissors.svg"
            player1 = "scissors"
        }
        choicePlayer.appendChild(imgPlayer)

        setTimeout(() => { random() }, 500)
        setTimeout(() => { rules() }, 1500)
    })
}


// PLAYER 2

let computer = document.querySelector('div.design-circle-shadow');

const random = () => {
    const randomNumber = Math.floor(Math.random() * 3);

    if (randomNumber === 0) {
        computer.classList.remove('design-circle-shadow')
        computer.classList.add('design-versus', 'rock')
        imgComputer.src = "images/icon-rock.svg"
        player2 = "rock"
    } else if (randomNumber === 1) {
        computer.classList.remove('design-circle-shadow')
        computer.classList.add('design-versus', 'paper')
        imgComputer.src = "images/icon-paper.svg"
        player2 = "paper"
    } else if (randomNumber === 2) {
        computer.classList.remove('design-circle-shadow')
        computer.classList.add('design-versus', 'scissors')
        imgComputer.src = "images/icon-scissors.svg"
        player2 = "scissors"
    }
    computer.appendChild(imgComputer)
}


// RULES

const rules = () => {

    if (player1 === 'rock' && player2 === 'scissors' ||
        player1 === 'scissors' && player2 === 'paper' ||
        player1 === 'paper' && player2 === 'rock') {

        win.style.display = "block"
        lose.style.display = "none"

        win.animate([
            { transform: "scale(0)", opacity: 0 },
            { transform: "scale(1.2)", opacity: 1, offset: 0.6 },
            { transform: "scale(1)", opacity: 1 }
        ], { duration: 600, easing: 'ease-out', fill: 'forwards' })

        score++

    } else if (player1 === 'rock' && player2 === 'paper' ||
        player1 === 'paper' && player2 === 'scissors' ||
        player1 === 'scissors' && player2 === 'rock') {

        lose.style.display = "block"
        win.style.display = "none"

        lose.animate([
            { transform: "translateY(-40px)", opacity: 0 },
            { transform: "translateY(0) translateX(-8px)", opacity: 1, offset: 0.4 },
            { transform: "translateY(0) translateX(8px)", offset: 0.55 },
            { transform: "translateY(0) translateX(-5px)", offset: 0.7 },
            { transform: "translateY(0) translateX(5px)", offset: 0.85 },
            { transform: "translateY(0) translateX(0)", opacity: 1 }
        ], { duration: 600, easing: 'ease-out', fill: 'forwards' })

        score--

    } else {
        win.style.display = "none"
        lose.style.display = "none"
    }

    if (score < 0) score = 0

    scoreBox.textContent = score
    localStorage.setItem('rps_score', score)

    scoreBox.classList.remove('score-flash')
    void scoreBox.offsetWidth
    scoreBox.classList.add('score-flash')

    btnPlayAgain.style.display = "block"
    btnPlayAgain.animate([
        { transform: "translateY(40px)", opacity: 0 },
        { transform: "translateY(0px)", opacity: 1 }
    ], { duration: 700, easing: 'ease-out', fill: 'forwards' })
}

// btn Play Again
btnPlayAgain.addEventListener('click', () => {
    document.location.reload()
})

// btn Rules
const div = document.createElement('div')
const imgRules = document.createElement('img')

btnRules.addEventListener('click', () => {
    imgRules.src = "images/image-rules.svg";
    const classToglgle = div.classList.toggle('img-rules')

    if (classToglgle) {
        btnRules.after(div)
        div.append(imgRules)
    } else {
        btnRules.nextElementSibling.remove(div)
    }
})
