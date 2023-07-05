
  const showVerticalMessage = (label) => {
    if(label){
        let value = label.slice(1) 
        label = "strada"[0].toUpperCase();
        let result = `${label}` + `${value}`;
        
    for(let char of result ) {
        console.log(result = char);
    };
       return result;
   };
  };

  showVerticalMessage("strada");