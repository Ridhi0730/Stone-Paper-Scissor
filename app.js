let userscore = 0;
let compscore = 0;

const scoreboard = document.querySelector(".score-board");
const choices = document.querySelectorAll(".choice");
const rock = document.querySelector("#rock");
const paper = document.querySelector("#paper");
const scissors = document.querySelector("#scissors");
// const userscore = document.querySelector("#user-score");
// const compscore = document.querySelector("#comp-score");
const msg = document.querySelector("#msg");
const user = document.querySelector("#user");
const comp = document.querySelector("#comp");

const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randomIdx = Math.floor(Math.random() * 3);
    return options[randomIdx];
}

const drawGame = () => {
    console.log("Game was a draw!")
    msg.innerText = "Game was a draw! Please try again."
    msg.style.backgroundColor = "#081b31"
}

showWinner = (userWin) =>{
    if(userWin){
        console.log("you win!");
            msg.innerText = "You win!"
            msg.style.backgroundColor = "green"
            userscore++
            user.innerText = userscore
        }
    else{
        console.log("you lose!");
        msg.innerText = "You Lose!"
        msg.style.backgroundColor = "red"
        compscore++
        comp.innerText = compscore
    }
}

const playGame = (userChoice) => {
    console.log("user chioce is = ", userChoice);
    //generate comp choice
    const compChoice = genCompChoice();
    console.log("comp chioce is = ", compChoice);

    if(userChoice === compChoice){
        drawGame();
    }
    else{
        let userWin = true;
        if(userChoice === "rock"){
            userWin = compChoice === "paper" ? false : true ;
        }
        else if(userChoice === "paper"){
            userWin = compChoice === "scissors" ? false : true ;
        }
        else{
            userWin = compChoice === "rock" ? false : true ;
        }
        showWinner(userWin);
    }
}

choices.forEach((choice) => {
    choice.addEventListener("click",()=>{
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});