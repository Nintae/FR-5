function countTime() {
    let count = 0;
    
    return function() {
        console.log(count++);
    }
}

function buttonStatusCheck() {
    return [...$button.classList].includes('active');
}

function buttonChange() {
    if (buttonStatusCheck()) {
        $button.classList.remove('active');
        $button.innerText = 'Start';
    } else {
        $button.classList.add('active');
        $button.innerText = 'Stop';
    }
}

function timerHandle() {
    
    if (buttonStatusCheck()) {
        clearInterval(interval);
    } else {
        interval = setInterval(() => {
            timer();
        },1000);    
    }
}

let $button = document.querySelector('.button');
let timer = countTime();
let interval;

$button.addEventListener('click', timerHandle);
$button.addEventListener('click', buttonChange);