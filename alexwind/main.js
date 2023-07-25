const TimerButton = document.getElementById('Timer');

let count = 0;
let isCounting = false; 
let IntervalId;

function ToggleTimer() {
    isCounting = !isCounting;
    console.log('sdf');
    console.log(isCounting);

    if(!isCounting) {
        console.log('123')
        return clearInterval(IntervalId);
    };

    IntervalId = setInterval(function() {
        console.log(count++);
    }, 1000)    
};








TimerButton.addEventListener('click', ToggleTimer);





















// TimerButton.addEventListener('click', () => {
    

    

//     const Timer = (i) => {
//         i = 0;
//         if(count) {        
//         console.log('hello')
//         count = false;
        
//         setInterval(function() {
//            console.log('log');
//         }, 1000);
//         console.log(count);
//         } else {
        
//         clearTimeout(EndThis);
//         let EndThis = setInterval(Timer, 1000);
//         };
//      };
//     Timer();


// });

