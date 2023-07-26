document.addEventListener("DOMContentLoaded", () => {
  const calcSubmit = document.getElementById("calcSubmit");
  const calcFirstValueInput = document.getElementById("calcFirstInput");
  const calcSecondValueInput = document.getElementById("calcSecondInput");
  const calcSelect = document.getElementById("calcSelect");
  const calcResult = document.getElementById("calcResult");

  let fisrtValue = 5;
  let secondValue = 5;
  let calcSignType = "addition";

  function handleCalculatingResult() {
    switch (calcSignType) {
      case "addition":
        return fisrtValue + secondValue;
      case "subtraction":
        return fisrtValue - secondValue;
      case "multiplication":
        return fisrtValue * secondValue;
      case "division":
        return fisrtValue / secondValue;
      default:
        return fisrtValue + secondValue;
    }
  }

  calcFirstValueInput.onchange = (e) => (fisrtValue = e.target.value);
  calcSecondValueInput.onchange = (e) => (secondValue = e.target.value);
  calcSelect.onclick = (e) => (calcSignType = e.target.value);

  calcSubmit.addEventListener("submit", (e) => {
    e.preventDefault();
    calcResult.textContent = `${handleCalculatingResult()}`;
  });
});
