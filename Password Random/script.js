function generatePassword(length, includeLowercase, includeUppercase , includeNumbercase , includeSymbolsrcase) {
    const Lowercase = "abcdefghijklmnopqrstuvwxys"
    const Uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYS"
    const Numbercase = "123456789"
    const Symbolsrcase = "+=-_*^&%$#@!?~.,"
    let Passord = ""

    for (let i = 0 ; i <= length - 1 ; i++) {
        let mode = Math.floor(Math.random() * 4) + 1
        if (mode == 1 && includeLowercase) {
            let value = mode = Math.floor(Math.random() * (Lowercase.length - 1) ) + 1
            Passord += Lowercase[value]
        }else if (mode == 2 && includeUppercase) {
            let value = mode = Math.floor(Math.random() * (Uppercase.length - 1)) + 1
            Passord += Uppercase[value]
        }else if (mode == 3 && includeNumbercase) {
            let value = mode = Math.floor(Math.random() * (Numbercase.length - 1)) + 1
            Passord += Numbercase[value]
        }else if (mode == 4 && includeSymbolsrcase) {
            let value = mode = Math.floor(Math.random() * (Symbolsrcase.length -1)) + 1
            Passord += Symbolsrcase[value]
        }else {
            length += 1
        }
    }

    return Passord

}

const length = 12
const includeLowercase = true
const includeUppercase = true
const includeNumbercase = true
const includeSymbolsrcase = false

const Password = generatePassword(length, includeLowercase, includeUppercase , includeNumbercase , includeSymbolsrcase)

console.log(`Passord : ${Password}`)