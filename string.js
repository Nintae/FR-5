let showVerticalMessage = (value) =>{
   if(value[0] == "s"){
    let upperCase = value[0].toUpperCase()
    
   if(value.length  > 7){
    let short = upperCase + (value.slice(2,7))
    console.log(short)
   }else{
    let norm = upperCase + (value.slice(1))
    for (vertical of norm){
        console.log(vertical);
    }
    return;
       }
    }else{
        return "1 symbol not s"
    }
    }


showVerticalMessage('strada');