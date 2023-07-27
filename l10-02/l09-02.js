const select = document.getElementById('select');

const input1 = document.getElementById('oneWindow');
const input2 = document.getElementById('twoWindow');

function onOperationButtonClickPlus() {
	var a = Number(input1.value);
	var b = Number(input2.value);

	var result;

	switch (select.value) {
		case '+':
			result = a + b;
			break;
		case '-':
			result = a - b;
			break;
		case '*':
			result = a * b;
			break;
		case '/':
			result = a / b;
			break;
	}
	document.getElementById('text').innerHTML = result;
}

buttonResult.addEventListener('click', onOperationButtonClickPlus);