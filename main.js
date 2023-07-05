function verticalStr (str) {
    let newStr = str[0].toUpperCase() + str.slice(1,7).toLowerCase();
    for(let char of newStr) {
        console.log(char)
    }
}
verticalStr('STRADA');
