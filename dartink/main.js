function showVerticalMessage(word) {
    if (word.at(0) === "s") {
        word = word[0].toUpperCase() + word.slice(1,7);
    } else {
        word = word.slice(0,7);
    }
    for (char of word) {
       console.log(char);
    }
   
}
showVerticalMessage('strada');
// showVerticalMessage('Programmer')