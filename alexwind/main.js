const countdown = (count) => {
      
    return function() {
        count--   
        console.log('осталось ' + count + ' секунд')
        if(count === 0) {
            console.log('Время вышло');
            clearInterval(Endthis);            
        };        
    };
};

let Endthis = setInterval(countdown(15), 1000)

