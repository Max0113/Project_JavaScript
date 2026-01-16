const Afficher_Element = document.getElementById("afficher_number")
let resulta = 0

function addNumber(n) {
    Afficher_Element.innerHTML += n
}

function setresulta() {
    try {
        Afficher_Element.innerHTML = eval(Afficher_Element.innerHTML)
    }catch (error) {
        Afficher_Element.innerHTML = "Error"
    }
}

function setclear() {
    Afficher_Element.innerHTML = ''
}
 