const colorsBg = ['#89BBFE', '#87BBA2', '#FFD23F', '#B20D30', '#22031F'];
const body = document.body;

function changeBgInterval() {
    setInterval(changeBg, 2000);
}

function changeBg() {
    body.style.backgroundColor = getRandomColor();
}

function getRandomColor() {
    const randomIndex = Math.floor(Math.random() * colorsBg.length);
    return String(colorsBg[randomIndex]);
}

changeBgInterval();