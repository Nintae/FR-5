const select = document.getElementById('select');

const input1 = document.getElementById('oneWindow');
const input2 = document.getElementById('twoWindow');

const input3 = document.getElementById('text');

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
	input3.innerHTML = result;
	const parent = document.querySelector('#calcElement');
	const newChild = document.createElement('div');
	parent.insertAdjacentElement('beforeend', newChild);
	newChild.textContent = result;

	newChild.addEventListener('click', () => {
		return newChild.remove();
	});
}

buttonResult.addEventListener('click', onOperationButtonClickPlus);
