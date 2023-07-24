const innerButton = document.getElementById('myButton');
let counter = false;
let i = 0;

innerButton.addEventListener('click', () => {

	if (counter === false) {
		counter = true;
		intervalId = setInterval(function () {
			console.log(`прошло секунд: ${i++}`);
		}, 1000);
	} else if (counter === true) {
		counter = false;
		clearInterval(intervalId);
	}
});