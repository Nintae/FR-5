const showVerticalMessage = (target) => { 
  if(target[0] === 's') {
     let newTarget = target[0].toUpperCase() + target.slice(1);
    
    for(let key of newTarget.slice(0, 7)) {
      console.log(key);
    }
  }
}

showVerticalMessage('strada');