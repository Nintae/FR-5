const showVerticalMessage = (str) => {
    str[0] == 's' ? str = str[0].toUpperCase()+str.slice(1, str.length) : str

    if(str.length <= 7){
    for (let char of str) {
        console.log(char);
      }
    } else {
        let part = str.slice(0, 7)
        for (let char of part) {
        console.log(char);
      }
        
    }
    
}

showVerticalMessage('strada');
showVerticalMessage('Hello');
showVerticalMessage('showVerticalMessage');