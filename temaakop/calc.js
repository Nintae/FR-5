let resultNumber
export function calc(numberOne, numberTwo, action) {
    switch(action) {
        case 'multiplication' :
            return resultNumber = numberOne * numberTwo;
        case 'division' :
            return resultNumber = numberOne / numberTwo;
        case 'addition' :
            return resultNumber = numberOne + numberTwo;
        case 'subtraction' :
            return resultNumber = numberOne - numberTwo;
    }
}
