const btn = document.getElementById('Background_Btn');

const ChangeBackgroundColor = () => {
    const colors = ['red', 'blue', 'green', 'orange'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    const bodyElmtn = document.getElementById('Body_class');
    bodyElmtn.style.backgroundColor = randomColor;    
}

btn.addEventListener('click', ChangeBackgroundColor)

setInterval(ChangeBackgroundColor, 2000);