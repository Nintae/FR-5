import { add, subtract, multiply, divide } from "./math.js";

function changeBg(event) {
  let body = document.body;
  let colors = ["#e6e6e6", "#f5f5dc", "#ffcccc", "#ccffcc", "#ccccff"];
  let index = Math.floor(Math.random() * colors.length);
  let color = colors[index];
  body.style.backgroundColor = color;
}

let changeBgButton = document.getElementById("change-bg");
changeBgButton.addEventListener("click", changeBg);

function func() {
  let num1 = document.getElementById("num1").value;
  let num2 = document.getElementById("num2").value;
  let op = document.getElementById("operator").value;

  if (isNaN(num1) || isNaN(num2)) {
    alert("Пожалуйста, введите корректные числа");
    document.getElementById("result").innerHTML = "";
    return;
  }

  num1 = Number(num1);
  num2 = Number(num2);
  let result;
  switch (op) {
    case "+":
      result = add(num1, num2);
      break;
    case "-":
      result = subtract(num1, num2);
      break;
    case "*":
      result = multiply(num1, num2);
      break;
    case "/":
      result = divide(num1, num2);
      break;
  }

  document.getElementById("result").innerHTML = result;
}

let button = document.getElementById("equal");

button.addEventListener("click", func);

const results = document.getElementById("results");

function addResult() {
  const value = Number(document.getElementById("result").innerHTML);

  const resultItem = document.createElement("div");
  resultItem.classList.add("result-item");

  resultItem.textContent = value;

  resultItem.addEventListener("click", function () {
    results.removeChild(resultItem);
  });

  results.appendChild(resultItem);
}
button.addEventListener("click", addResult);
console.log("module 1");
