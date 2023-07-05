function showVerticalMessage (str) {
    let newStr = '';
    let startNum = 0;
    let endNum = str.length <= 7 ? str.length : 7; 

    if (str.slice(0, 1) === 's') {    
        newStr = `${str.slice(0,1).toUpperCase()}\n`;
        startNum = 1;
    }

    for (let i = startNum; i < endNum; i++) {
        newStr += `${str.at(i)}\n`;
    }

    return newStr;
}

console.log(showVerticalMessage('strada strada'));