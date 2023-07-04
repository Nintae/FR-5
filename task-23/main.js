let showVerticalMessage =(message)=>{

    let str=String(message);

    if(str.length > 7){
       // str = String(message).slice(0,7);
       str = str.slice(0,7);
     
    }

    if(String( message).startsWith('s')){
        str='S' + str.slice(1);
       
    }

   for(let char of str){
        console.log(char);
    }
    
}
showVerticalMessage('strada78');


