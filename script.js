const getResult = document.getElementById("getResult");

function click() {
  let firstNum = Number(document.getElementById("firstNum").value);
  let secondNum = Number(document.getElementById("secondNum").value);
  let operator = document.getElementById("operator").value;

  if (operator === "+") {
    calc = firstNum + secondNum;
    document.getElementById("result").innerHTML = calc;
  } else if (operator === "-") {
    calc = firstNum - secondNum;
    document.getElementById("result").innerHTML = calc;
  } else if (operator === "/" && firstNum !== 0 && secondNum !== 0) {
    calc = firstNum / secondNum;
    document.getElementById("result").innerHTML = calc;
  } else if (operator === "*") {
    calc = firstNum * secondNum;
    document.getElementById("result").innerHTML = calc;
  } else {
    alert("error");
    document.getElementById("result").innerHTML = "error";
  }
}

getResult.addEventListener("click", click);
