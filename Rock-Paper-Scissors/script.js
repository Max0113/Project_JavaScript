let choice = ["Rock" , "Paper", "Scissors"] ;
let win ;

let result = ""
let Py_Score = 0
let Co_Score = 0


const Result_Element = document.getElementsByClassName("Result")
const Score_Element = document.querySelectorAll("p.score")
const AfficheChoise_Element = document.querySelectorAll("p.Choice")


function Addresult(choice_player,index) {
    result = Math.floor(Math.random() * choice.length)
    AfficheChoise_Element[0].innerHTML = `PLAYER : ${choice_player}`
    AfficheChoise_Element[1].innerHTML = `Computer : ${choice[result]}`
    if (index == result) {
        Result_Element[0].innerHTML = "amendment ||"
    }else if ((index - result + 3) % 3 === 1) {
        Result_Element[0].innerHTML = "You Win 🎉"
        Py_Score++
        Score_Element[0].innerHTML = `Player score : ${Py_Score}`
    }else {
        Result_Element[0].innerHTML = "You Lose ❌"
        Co_Score++
        Score_Element[1].innerHTML = `Computer score : ${Co_Score}`
    }
}

console.log(AfficheChoise_Element)
