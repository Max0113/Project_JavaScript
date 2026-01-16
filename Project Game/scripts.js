const Number_Lable = document.getElementById("Number");
const Rendom_Button = document.getElementById("Rendom");
const Input_Element = document.getElementById("Input");
const Verification_Element = document.getElementById("Verification");

const min = 0;
const max = 4;
let random_NM;

Verification_Element.style.fontSize = '15px' ;
console.log(Input_Element.value)

function click() {
    random_NM = Math.floor(Math.random() * (max - min + 1)) + min;
    
    if (random_NM == Input_Element.value) {
        Verification_Element.style.color = "green" ;
        Verification_Element.textContent = "You are Win";
        Input_Element.value = "";
    }else if (Input_Element.value == "") {
        Verification_Element.textContent = "Please entre a value";
    } 
    else {
        Verification_Element.style.color = "red" ;
        Verification_Element.textContent = "You are Loss";
        Input_Element.value = "";
    }
    
    Number_Lable.textContent = random_NM;
}

