const NumberInputElement = document.getElementById("Number")
const toFahrenheitElement = document.getElementById("toFahrenheit")
const toCelsiusElement = document.getElementById("toCelsius")
const TemperaturResultaElenent = document.getElementById("Temperatur")

function conver() {
    if (toCelsiusElement.checked) {
        let Number1 = NumberInputElement.value
        if(!isNaN(Number1)) {
           let Resulta = Number(Number1) * 9 / 5 + 32
           TemperaturResultaElenent.innerHTML = Resulta.toFixed(1) + ' F'
        }else {
            TemperaturResultaElenent.innerHTML = 'Entrer <br> un Number !!'
        }
    }else if (toFahrenheitElement.checked) {
        let Number1 = NumberInputElement.value
        if(!isNaN(Number1)) {
           let Resulta = (Number(Number1)-32)*(5/9)
           TemperaturResultaElenent.innerHTML = Resulta.toFixed(1) + ' C'
        }else {
            TemperaturResultaElenent.innerHTML = 'Entrer <br> un Number !!'
        }
    }else {
        TemperaturResultaElenent.innerHTML = 'checked !!'
    }
}

console.log(parseInt("3.12px"))