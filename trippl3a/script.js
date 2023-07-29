const changeBackgroundBtn = document.querySelector('#change-bg')

changeBackgroundBtn.addEventListener('click', (e) => {
    e.preventDefault()
    setInterval(setBgColor, 2000)
})


function pickRandomColor() {
    const colors = ['#FEBBCC', '#916DB3', '#FD8D14', '#CECE5A', '#FFE17B', '#91C8E4']
    const colorIndex = Math.floor(Math.random() * colors.length)
    return colors[colorIndex]
}

function setBgColor() {
    const bgColor = pickRandomColor()
    document.body.style.backgroundColor = bgColor
}