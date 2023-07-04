function showVerticalMessage(verticalString) {
    verticalString.startsWith("s") ? verticalString = "S" + verticalString.substring(1) : true;
    for (const letter of verticalString.slice(0, 7)) {
        console.log(`//${letter}`)
    }
};


showVerticalMessage('strada')
showVerticalMessage('1234567789');