const Operations = document.getElementById('Operations');
const EqualBtn = document.getElementById('Final');
const Equal = document.getElementById('Equal');

const ERR_MSG_EMPTYLINE = 'PLEASE ENTER A NUMBER';
const ERR_MSG_ISNAN = 'ENTERED NOT A NUMBER';
const ERR_MSG_CNTDIVIDEZERO = 'CANT DIVIDE BY ZERO';


const Handler = () => {

    const FirstNumber = document.getElementById('FirstNumber').value;
    const SecondNumber = document.getElementById('SecondNumber').value;  
    const IsFirstNumber = Number(FirstNumber);
    const IsSecondNumber = Number(SecondNumber);
    const opera = Operations.value;

    //задания 12

    const createNewDiv = document.createElement('div');
    const ResultList = document.getElementById('ResultList');


    if(FirstNumber === '' || SecondNumber === '') {
        alert(ERR_MSG_EMPTYLINE); 
    }

    if(isNaN(FirstNumber) || isNaN(SecondNumber)) {
        alert(ERR_MSG_ISNAN);
    }

    if(SecondNumber == 0 && opera == '/') {
        alert(ERR_MSG_CNTDIVIDEZERO)
    }
 
    const calc = (Operation, FirstNum, SecondNum) => {
        let result;
        switch (Operation) {
            case '+' :
            result = FirstNum + SecondNum;
            break;

            case '-' :
            result = FirstNum - SecondNum;
            break;

            case '*' :
            result = FirstNum * SecondNum;
            break;

            case '/' :
            result = FirstNum / SecondNum;
            break;
        }
        Equal.innerHTML = result;
        createNewDiv.textContent = result;
        ResultList.appendChild(createNewDiv);
        
    }
    calc(opera, IsFirstNumber, IsSecondNumber)
}

EqualBtn.addEventListener('click', () => Handler());

// удаление при клике на элемент задания 12

document.getElementById('ResultList').onclick = (e) => {
    e.target.remove();
}




