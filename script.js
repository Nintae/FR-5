const STOP = "stop";
const PLAY = "play";

let initStateSec = STOP;
let currStateSec = initStateSec;
let secLeft = 0;
let timer;
function startStop() {
  if (currStateSec === STOP) {
    currStateSec = PLAY;
    timer = setInterval(function () {
      secLeft = secLeft + 1;
      console.log(secLeft);
    }, 1000);
  } else {
    currStateSec = STOP;
    clearInterval(timer);
  }
}
