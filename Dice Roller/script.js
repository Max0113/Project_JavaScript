// Diclaration des Element de HTML

const Input_Number = document.getElementById("number")
const Rusolt_Element = document.getElementById("affiche_reuslta")
const Imge_Element = document.getElementById("imge")


// Les function de Project

function rollDice() {
    var values = []
    var imges = []

    for (let i = 0 ; i < Number(Input_Number.value) ; i++) {
        const value = Math.floor(Math.random() * 6) + 1 ;
        values.push(value)
        imges.push(`<img src="imge/dice-face${value}.png" alt="dice face ${value}" width="100px">`)
    }
 
    
    Rusolt_Element.innerHTML = "Dict : " + values.join(',') 
    Imge_Element.innerHTML = imges.join('')
}
