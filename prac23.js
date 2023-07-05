function showVerticalMessage(strada = 'strada'){

    if (strada[0] == "s"){
     let s = strada[0].toUpperCase();
     for( let char of strada){
         let sym = s + "trada";
         char = sym;
         if(char.length > 7){
            let short =  char.substring(0,6)
            char = short 
         }   

         for (let key of char){
             console.log(key);
            }
            return;        
      }

     }




}


showVerticalMessage();