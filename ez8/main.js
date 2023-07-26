const res = document.querySelector('.result');
const btn = document.querySelector('.btn');
const valOne = document.querySelector('.val-one');
const valTwo = document.querySelector('.val-two');
const select = document.querySelector('.select');

let result;

function addResult() {
    res.textContent = result;
}

const addValue = () => {
    switch(select.value) {
        case 'plus':
            result = +valOne.value + (+valTwo.value);
            return addResult();
        case 'minus':
            result = +valOne.value - (+valTwo.value);
            return addResult();
        case 'multi':
            result = +valOne.value * (+valTwo.value);
            return addResult();
        case 'div':
            result = (+valOne.value / (+valTwo.value)).toFixed(2);
            return addResult();
        default:
            return false;
    }
}

btn.addEventListener('click', () => {
    if(valOne.value === '' || valTwo.value === '') {
        alert('Ничего нет!');
        return false;
    } else if(isNaN(valOne.value) || isNaN(valTwo.value)) {
        alert('Где-то есть не цифры');
        return false;
    } else if(!(isNaN(valOne.value)) || !(isNaN(valTwo.value))) {
        addValue();
    }
})