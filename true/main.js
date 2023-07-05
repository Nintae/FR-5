
  const showVerticalMessage = (label) => {
    let  result = label;
    if(label[0] === "s"){
        const value = label.slice(1)
        const first = label[0].toUpperCase();
        result = `${first}${value}`;
    };
        
    for(let char of result ) {
        console.log(char);
    };
    
   };

  showVerticalMessage("Strada");