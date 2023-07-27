
const Operations = document.getElementById('Operations');
const EqualBtn = document.getElementById('Final');
const Equal = document.getElementById('Equal').value;

const calc = () => {
    
const FirstNumber = document.getElementById('FirstNumber').value;
const SecondNumber = document.getElementById('SecondNumber').value;
const opera = Operations.value;
const IsFirstNumber = Number(FirstNumber);
const IsSecondNumber = Number(SecondNumber);

let result;

    switch (opera) {
        case '+' :
        result = IsFirstNumber + IsSecondNumber;
        break;

        case '-' :
        result = IsFirstNumber - IsSecondNumber;
        break;

        case '*' :
        result = IsFirstNumber * IsSecondNumber;
        break;

        case '/' :
        result = IsFirstNumber / IsSecondNumber;
        break;     
    }
    console.log(result);
}

EqualBtn.addEventListener('click', () => calc());









