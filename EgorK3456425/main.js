// Задание 1
// function sayMyName() {
//     console.log('Egor');
// }
// setTimeout(sayMyName,5000);
//sayMyName() вызов функции без setTimeout



function countdown (start,end) {
  let stopInterval = setInterval(() => { 
    start++

    if ( start === 9)  { 
        clearInterval(stopInterval)
        console.log('осталось времени',start); 
  }else   { end === 10  } 
  console.log('время вышло');},1000); 

}
countdown()
