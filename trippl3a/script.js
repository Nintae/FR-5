const ELEMENT_SELECTORS = {
    NUMBER_INPUT: '.number-input',
    OPERATION: '#operation',
    EQUAL_BUTTON: '#equal-button',
    RESULT: '#result',
}

const equalButton = document.querySelector(ELEMENT_SELECTORS.EQUAL_BUTTON)

function divByZeroError() {
    const zero = document.querySelectorAll(ELEMENT_SELECTORS.NUMBER_INPUT)[1]
    zero.style.backgroundColor = 'red'
    setTimeout(() => zero.style.backgroundColor = 'white', 1000)
}

function calc(operation, a, b) {
    switch (operation) {
        case '*':
            return a * b
        case '+':
            return a + b
        case '-':
            return a - b
        case '/':
            if (isFinite(a / b)){
                if ((a / b) % 1) {
                    return (a / b).toFixed(2)
                }
                return a / b
            } else {
                divByZeroError()
                return ''
            }
    }
}

equalButton.addEventListener('click', () => {
    const numberInputs = document.querySelectorAll(ELEMENT_SELECTORS.NUMBER_INPUT)
    const operation = document.querySelector(ELEMENT_SELECTORS.OPERATION).value
    const resultParagraph = document.querySelector(ELEMENT_SELECTORS.RESULT)
    const numbers = []

    numberInputs.forEach(el => numbers.push(Number(el.value)))
    const result = calc(operation, ...numbers)

    resultParagraph.textContent = result
    addLastResult(result)
})

function addLastResult(result) {
    const resultsSection = document.querySelector('.results')
    const lastResultDiv = document.createElement('div')
    lastResultDiv.textContent = result
    lastResultDiv.addEventListener('click', e => {
        resultsSection.removeChild(e.target)
    })
    resultsSection.appendChild(lastResultDiv)
}