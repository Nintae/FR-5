








function showVerticalMessage (name) {
    if (name.length > 7) { 
    name.slice(0, 6);
    nameSlice = name.slice (0,6)
    };
    nameSlice = nameSlice[0].toUpperCase() + name.slice(1,6);
    for (let char of nameSlice) {
        console.log(char);
    }
    
};

showVerticalMessage('strada123');


































function showVerticalMessage(){
    let strada = 'strada';

       if (strada[0] == "s"){
        strada[0].toUpperCase()
       }
       let trada = strada[0] + "trada";

    for( let char of trada){
        console.log(char)
    }
    return;
   
}

showVerticalMessage();




function showVerticalMessage(verticalString) {
    verticalString.startsWith("s") ? verticalString = "S" + verticalString.substring(1) : true;
    for (const letter of verticalString.slice(0, 7)) {
        console.log(`//${letter}`)
    }
};


showVerticalMessage('strada')
showVerticalMessage('1234567789');
