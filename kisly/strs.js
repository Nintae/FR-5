const TARGET = 's' 

function checkFirstLetter(str) {
    if (str[0] == TARGET) {
        return 1
    } else {
        return 0;
    }
}

function showLetters(str) {
    for (let i = 0; i < str.length; i++) {
        console.log('\\\\ ' + str[i]);
    }
}

function showVerticalMessage(str) {
    if(checkFirstLetter(str)) {
        console.log('\\\\ ' + str[0].toUpperCase());
        showLetters(str.slice(1, 7));
    } else {
        showLetters(str.slice(0, 7));
    }
    console.log('');
}

showVerticalMessage('strada the best');
showVerticalMessage('forever');
showVerticalMessage('123');