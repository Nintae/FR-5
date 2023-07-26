const resultBtn =document.getElementById("resultBtn");

let firstValue=document.getElementById("firstInput");
let secondValue=document.getElementById("secondInput");
let resultText =document.getElementById("resultField");
let operation = document.getElementById("operationsList");

function result(){

    if(firstValue.value==='' || secondValue.value===''){
        resultText.textContent='ошибка';
    }
    else{

        if(operation.value==='add'){
            resultText.textContent = (firstValue.value*1) + (secondValue.value*1);
        }
        if(operation.value==='minus'){
            resultText.textContent = (firstValue.value*1) - (secondValue.value*1);
        }
        if(operation.value==='milt'){
            resultText.textContent = (firstValue.value*1) * (secondValue.value*1);
        }
        if(operation.value==='dev'){
            if(firstValue.value === '0' || secondValue.value==='0')
            {
                resultText.textContent='на 0 делить нельзя'
            }
            else{
                resultText.textContent = (firstValue.value*1) / (secondValue.value*1);
            }
          
        }
    }
}
resultBtn.addEventListener('click', result);