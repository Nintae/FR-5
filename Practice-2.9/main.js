const FIRST_INPYT = document.getElementById('firstInpyt');
const SECOND_INPYT = document.getElementById('secondInpyt');
const NEW_OPTION = document.getElementById('newOption');
const BUTTON = document.getElementById('newButton');
const RESULT = document.getElementById('result');

function caclculate() {
  if (NEW_OPTION.value == '+') {
    RESULT.textContent = +FIRST_INPYT.value + +SECOND_INPYT.value;
  } else if (NEW_OPTION.value == '-') {
    RESULT.textContent = +FIRST_INPYT.value - +SECOND_INPYT.value;
  } else if (NEW_OPTION.value == '*') {
    RESULT.textContent = +FIRST_INPYT.value * +SECOND_INPYT.value;
  } else if (NEW_OPTION.value == '/') {
    RESULT.textContent = +FIRST_INPYT.value / +SECOND_INPYT.value;
  }

  if (FIRST_INPYT.value === "") {
    alert('First number is empty');
    RESULT.textContent = 'Eror';
  } else if (SECOND_INPYT.value === "") {
    alert('Second number is empty');
    RESULT.textContent = 'Eror';
  }
};

BUTTON.addEventListener('click', caclculate);