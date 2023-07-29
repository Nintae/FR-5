export function add(a, b) {
    return numberOfDecimalPlaces(a + b);
}

export function substract(a, b) {
    return numberOfDecimalPlaces(a - b);
}

export function multi(a, b) {
    return numberOfDecimalPlaces(a * b);
}

export function division(a, b) {
    if (b !=0 ) {
        return numberOfDecimalPlaces(a / b);
    } else {
        alert('нельзя делить на 0');
        return 'error';
    }
}

export function numberOfDecimalPlaces(num) {
    const str = String(num);
    const indexPoint = str.indexOf('.');
    if (indexPoint != -1 && (str.length - indexPoint) > 5) {
        return Number(num.toFixed(5));
    }
    return num;
}