let condition = false;
let count = 0;
let intervalId;

function stopwatch(){
    clearInterval(intervalId)
    condition = !condition;
    intervalId = setInterval(function(){
        console.log(count);
        count++;
    },1000)
    if(!condition){
        console.log('нажал на стоп')
        clearInterval(intervalId)
    }
}

const button = document.getElementById('myButton');

button.addEventListener("click", stopwatch)

