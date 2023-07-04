const showVerticalMessage = (stroka) => {
    if (!stroka == '') {
      if (stroka[0] === 's') {
      let newStr = stroka[0].toUpperCase() + stroka.slice(1);
        for(let key of newStr.slice(0, 7)) {
         console.log(key);
       }
    } else {
      for(let key of stroka.slice(0, 7)) {
         console.log(key);
       }
    }
    } else {
      console.log('Введите аргумент для функции');
    }
  };
  
  
  showVerticalMessage('strada');
  showVerticalMessage('Strada');
  showVerticalMessage('New message');
  showVerticalMessage('');