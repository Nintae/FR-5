const showVerticalMessage = (key) => {
    for (let i = 0; i < key.length; i++) {
      if (key.length >= 7 || key[0] === "s") {
        key = key.slice(0, 7);
        key = key[0].toUpperCase() + key.slice(1);
      }
      console.log(key[i]);
    }
  }
  showVerticalMessage('Stradayrn')
