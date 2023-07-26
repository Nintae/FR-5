let button = document.getElementById("equal");
button.addEventListener("click", func);

let op;
function func() {
  let num1 = document.getElementById("num1").value;
  let num2 = document.getElementById("num2").value;

  if (isNaN(num1) || isNaN(num2)) {
    alert("Пожалуйста, введите корректные числа");
    document.getElementById("result").innerHTML = "";
    return;
  }

  num1 = Number(num1);
  num2 = Number(num2);
  let result;
  op = document.getElementById("operator").value;
  switch (op) {
    case "+":
      result = num1 + num2;
      break;
    case "-":
      result = num1 - num2;
      break;
    case "*":
      result = num1 * num2;
      break;
    case "/":
      result = num1 / num2;
      break;
  }
  document.getElementById("result").innerHTML = result;
}
