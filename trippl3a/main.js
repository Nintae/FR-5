function ucFirst(str) {
    return str[0].toUpperCase() + str.slice(1)
}

console.log(ucFirst('вася'))

function checkSpam(str) {
    const strLowerCase = str.toLowerCase()
    if (strLowerCase.includes('viagra') || strLowerCase.includes('xxx')) {
        return true
    }
    return false
}

console.log(checkSpam('buy ViAgRA now') == true)
console.log(checkSpam('free xxxxx') == true)
console.log(checkSpam("innocent rabbit") == false)

function truncate(str, maxlength) {
    if (str.length > maxlength) {
        str = str.slice(0, maxlength - 3) + '...'
    }
    return str
}

console.log(truncate("Вот, что мне хотелось бы сказать на эту тему:", 20))

function extractCurrencyValue(str) {
    return Number(str.slice(1))
}

console.log(extractCurrencyValue('$120'))

function showVerticalMessage(str) {
    if (str[0] === 's') {
        str = 'S' + str.slice(1)
    }
    if (str.length > 7) {
        str = str.substr(0, 7)
    }
    for (const char of str) {
        console.log(char)
    }
}

showVerticalMessage('strada');
showVerticalMessage('javascript the best language')