function showVerticalMessage(str) {
        const firstStringCheck = (str[0] === 's') ? console.log(`S`) : console.log(str[0]);
        for (i = 1; (i < str.length) && (i < 7); i++) {
            console.log(str[i]);
        }
        console.log('\n')
    }

showVerticalMessage('strada');
showVerticalMessage('stra');
showVerticalMessage('notstrada');