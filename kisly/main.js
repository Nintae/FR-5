import './math.js';
import { add, div, multi, subtract } from './math.js';

document.addEventListener("DOMContentLoaded", () => {    
    const button = document.getElementById('calcButton');

    function calculating() {
        const firstNumber = +document.getElementById('firstNumber').value
        const secondNumber = +document.getElementById('secondNumber').value
        const operator = document.getElementById('operator').value
        let res;
        switch(operator) {
            case '+':
                res = add(firstNumber, secondNumber); 
                break;
            case '-':
                res =  subtract(firstNumber, secondNumber);
                break;
            case '/':
                if(secondNumber != 0){            
                    res = div(firstNumber, secondNumber); 
                    break;
                } else {
                    alert('На ноль делить нелья');
                    return;
                }
            case '*':
                res = multi(firstNumber, secondNumber);
                break;
        }
        const result = document.getElementById('result');
        result.innerText = res;
        showPreviousResults(res);
    }


    function showPreviousResults(result) {
        const newDiv = document.createElement('div');
        newDiv.textContent = result;
        newDiv.style.fontFamily = 'Inter';
        newDiv.style.fontSize = '17px'
        newDiv.style.margin = '5px'
        document.body.appendChild(newDiv);
        newDiv.addEventListener('click',  () => newDiv.remove());
    }


    button.addEventListener('click', calculating); 
});