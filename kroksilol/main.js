const button = document.getElementById('equal');

function calc() {
  const var1 = +document.getElementById('var1').value;
  const var2 = +document.getElementById('var2').value;
  const operator = document.getElementById('select').value;
  let res;
  switch(operator) {
      case '+':
          res = var1 + var2; 
          break;
      case '-':
          res =  var1 - var2;
          break;
      case '*':
              res = var1 * var2;
              break;
      case '/':
          if(var2 != 0){            
              res = var1 / var2; 
              break;
          } else {
              alert('На ноль делить нельзя');
              return;
          }
  }
  const result = document.getElementById('result');
  result.innerText = res;
  }

  button.addEventListener('click', calc);
