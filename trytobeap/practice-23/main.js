function showVerticalMessage(str) {
    if (str[0] == 's') {
        str = str[0].toUpperCase() + str.substring(1);
    }
    if (str.length > 7) {
        for (let i = 0; i < 7; i++) {
            console.log(str.at(i));
        }
    } else {
        for (let char of str) {
            console.log(char);
        }
    }
}

showVerticalMessage('strada');