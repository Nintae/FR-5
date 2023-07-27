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
        }
        calc(opera, IsFirstNumber, IsSecondNumber)
}

EqualBtn.addEventListener('click', () => Handler());




