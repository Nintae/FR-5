function ChangeString(str) {
    if(str.at(0)) {
       str = str.at(0).toUpperCase() + str.slice(1, 7)
    }
 
    for(let char of str){
       console.log(char)
    }
 }  
 
 ChangeString('Stradaniya');