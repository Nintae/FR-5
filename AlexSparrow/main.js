const calcResult = document.getElementById('resultId');

function resultClickHandler() {
    console.log('handler ON');
}

calcResult.addEventListener('click', resultClickHandler);