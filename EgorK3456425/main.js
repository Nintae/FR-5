
let seconds = 0  
let timer;
let keyVariable = false
function countDown(){
    keyVariable = !keyVariable
    let timer = setInterval(() =>{console.log(seconds++)
    
    if(!keyVariable ) {
        clearInterval(timer);
    
    }
},1000);
}

const button = document.getElementById('secundomer-button');
button.addEventListener("click", countDown)