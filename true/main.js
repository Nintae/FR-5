
  const showVerticalMessage = (label) => {
    if(label){
        const value = label.slice(1)
        const first = label[0].toUpperCase();
        const result = `${first}${value}`;
        
    for(let char of result ) {
        console.log(result = char);
    };
       return result;
   };
  };

  showVerticalMessage("strada");