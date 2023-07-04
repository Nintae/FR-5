function showVerticalMessage(verticalString) {
    if (verticalString[0] === "s") {
        verticalString = "S" + verticalString.substring(1)
        for (const letter of verticalString.slice(0, 7)) {
            console.log(`//${letter}`)
        }
    } else {
        for (const letter of verticalString.slice(0, 7)) {
            console.log(`//${letter}`)
        }
    }
};


// showVerticalMessage('strada')
showVerticalMessage('1234567789');