let seconds = 0  
let timer;
let keyVariable = false
function countDown(){
    keyVariable = !keyVariable
    if(!keyVariable ) {
        clearInterval(timer);

    } else {
         timer = setInterval (() =>{console.log(seconds++)}, 1000);
 }
}
const button = document.getElementById('secundomer-button');
button.addEventListener("click", countDown)
