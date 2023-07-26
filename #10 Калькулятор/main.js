let buttonEqual = document.getElementById("equal");
let Operator = document.getElementById("operator-select");
let input1 = document.getElementById("input1");
let input2 = document.getElementById("input2");

function buttonClickHandler() {
	if (isNaN(+input1.value) === true || isNaN(+input2.value) === true) {
		return alert("Введите число");
	} else {
		switch (Operator.value) {
			case "plus":
				let result1 = +input1.value + +input2.value;
				document.getElementById("result").textContent = result1;
				break;
			case "minus":
				let result2 = +input1.value - +input2.value;
				document.getElementById("result").textContent = result2;
				break;
			case "multiply":
				let result3 = +input1.value * +input2.value;
				document.getElementById("result").textContent = result3;
				break;
			case "divide":
				if (+input2.value == 0) {
					document.getElementById("result").textContent = "∞";
				} else {
					let result4 = +input1.value / +input2.value;
					document.getElementById("result").textContent = result4;
				}
				break;
			default:
				alert("Eror");
		}
	}
}

buttonEqual.addEventListener("click", buttonClickHandler);
