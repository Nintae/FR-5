const showVerticalMessage = (str, maxlength = 7) => {

    if (str.length > maxlength) {
        str = str.slice(0, maxlength);
    }
    
    if (str[0] === 's'){
        str = str[0].toUpperCase() + str.slice(1);
    }
    
    for(let char of str){
        console.log(char);
    }
    
}

showVerticalMessage('scheduler');