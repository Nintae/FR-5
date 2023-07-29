let buttonEqual = document.getElementById("equal");
let Operator = document.getElementById("operator-select");
let input1 = document.getElementById("input1");
let input2 = document.getElementById("input2");
const container = document.querySelector(".result-cont");
let i = 0;

function buttonClickHandler() {
	let result;
	if (isNaN(+input1.value) === true || isNaN(+input2.value) === true) {
		return alert("Введите число!");
	} else {
		switch (Operator.value) {
			case "plus":
				result = +input1.value + +input2.value;
				document.getElementById("result").textContent = result;
				break;
			case "minus":
				result = +input1.value - +input2.value;
				document.getElementById("result").textContent = result;
				break;
			case "multiply":
				result = +input1.value * +input2.value;
				document.getElementById("result").textContent = result;
				break;
			case "divide":
				if (+input2.value == 0) {
					document.getElementById("result").textContent = "∞";
				} else {
					result = +input1.value / +input2.value;
					document.getElementById("result").textContent = result;
				}
				break;
			default:
				alert("Eror");
		}

		const newDiv = document.createElement("div");
		newDiv.textContent = result;
		newDiv.style.display = "flex";
		container.appendChild(newDiv);

		newDiv.addEventListener("click", function () {
			newDiv.remove();
		});

		// container[0].innerHTML += `<div class = "delete__div${i}" onclick="document.querySelector('.delete__div${i}').remove()"><h3 class = "result__name">${result}</h3></div>`;
		// i++
	}
}
buttonEqual.addEventListener("click", buttonClickHandler);
