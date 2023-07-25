const inputA = document.getElementById('inputA');
const inputB = document.getElementById('inputB');
const selectA = document.getElementById('selectA');
const equal = document.getElementById('equal');
const result = document.getElementById('result');

equal.addEventListener('click', () => {
    console.log('Вывожу любое событие в консоль, чтобы проверить работу этого события')
    result.textContent = eval(inputA.value + selectA.value + inputB.value)
    console.log(inputA.value + selectA.value + inputB.value + '=' + result.textContent)
})
