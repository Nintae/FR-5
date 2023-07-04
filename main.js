function showVerticalMessage(verticalString) {
    if (verticalString[0] === "s") {
        verticalString = "S" + verticalString.substring(1)
        verticalString = verticalString.slice(0, 7)
        for (const letter of verticalString) {
            console.log(`//${letter}`)
        }
    } else {
        verticalString = verticalString.slice(0, 7)
        for (const letter of verticalString) {
            console.log(`//${letter}`)
        }
    }
};


// showVerticalMessage('strada')
showVerticalMessage('1234567789');