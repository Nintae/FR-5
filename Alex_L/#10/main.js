const firstNumb = document.getElementById("first-numb");
const secondNumb = document.getElementById("second-numb");
const result = document.getElementById("result");

const select = document.getElementById("select");

const plus = document.getElementById("plus").value;
const minus = document.getElementById("minus").value;
const multiplication = document.getElementById("multiplication").value;
const division = document.getElementById("division").value;

const btn = document.getElementById("btn");

function showResult() {
  if (select.value === plus) {
    result.value = Number(firstNumb.value) + Number(secondNumb.value);
  }
  if (select.value === minus) {
    result.value = Number(firstNumb.value) - Number(secondNumb.value);
  }
  if (select.value === multiplication) {
    result.value = Number(firstNumb.value) * Number(secondNumb.value);
  }
  if (select.value === division) {
    result.value = (Number(firstNumb.value) / Number(secondNumb.value)).toFixed(
      2
    );
    if (firstNumb.value == 0 || secondNumb.value == 0) {
      result.value = 0;
      alert("При делении на ноль будет - ноль");
      let test = prompt(
        "Узнать подробней?",
        "https://ru.wikipedia.org/wiki/%D0%94%D0%B5%D0%BB%D0%B5%D0%BD%D0%B8%D0%B5_%D0%BD%D0%B0_%D0%BD%D0%BE%D0%BB%D1%8C"
      );
      window.open(test, "_blank");
    }
  }
}

btn.addEventListener("click", showResult);
