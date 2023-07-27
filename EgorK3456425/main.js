// Задание 1
// function sayMyName() {
//     console.log('Egor');
// }
// setTimeout(sayMyName,5000);
//sayMyName() вызов функции без setTimeout



let seconds = 10

function countDown(seconds){
    let interval = setInterval(() =>{console.log(seconds--)
    
    if(seconds === 0 ) {
        clearInterval(interval);
    
    }
},1000);
}
countDown(seconds);
