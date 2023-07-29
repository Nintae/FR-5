
const BUTTON = document.getElementById("equal");
  
  

BUTTON.addEventListener('click', () => {
  const operation = document.getElementById('operation').value;
  const enterTheNumber = +document.getElementById('firstValue').value;
  const enterTheNumber2 = +document.getElementById('number2').value;
  const result = document.getElementById('result');

  
  function calc(operation, enterTheNumber, enterTheNumber2) {
   switch(operation){
      case '+' :
          return  enterTheNumber + enterTheNumber2;
      case '-' :
        return enterTheNumber - enterTheNumber2; 
      case '*' :
        return enterTheNumber * enterTheNumber2;
      case '/' :
        return enterTheNumber / enterTheNumber2
    };
  };
  result.textContent = calc(operation, enterTheNumber, enterTheNumber2);
});