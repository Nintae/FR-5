const FIRST_NUM = document.getElementById('first_num');
const SECOND_NUM = document.getElementById('second_num');
const SMOOTH = document.getElementById('smooth');
const RESULT = document.getElementById('result').textContent;
const OPERATOR = document.getElementById('select')

const OPERATOR_ID = { 
    SUM : 'sum',
    SUBSTRACT : 'substract',
    MULTI : 'multi'
}

function calcResult () {
   let result; 
   let a = FIRST_NUM.value;
   let b = SECOND_NUM.value;
   let operator = OPERATOR.value;

   switch (operator){
        case OPERATOR_ID.SUM :
            result = Number(a) + Number(b);
            break;
        case OPERATOR_ID.SUBSTRACT :
            result = a - b;
            break;
        case OPERATOR_ID.MULTI :
            result = a * b;
            break  
   };
   return document.getElementById('result').textContent = result;
}

SMOOTH.addEventListener('click', calcResult)