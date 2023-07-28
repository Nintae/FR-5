const button = document.getElementById('equal');

const calc = () =>  {
    const var1 = document.getElementById('var1').value.trim();
    const var2 = document.getElementById('var2').value.trim();
    
    // Проверяем, что оба поля заполнены и являются числами
    if (var1 === '' || var2 === '' || isNaN(var1) || isNaN(var2)) {
      alert('Введите числа в поля');
      return;
    }
    
    const num1 = +var1;
    const num2 = +var2;
  
    const operator = document.getElementById('select').value;
    let res;
    let divResults = document.createElement('div');

    divResults.style.padding = '10px';
    divResults.style.marginTop = '10px';
    divResults.style.backgroundColor = 'lightgray';
    divResults.style.borderRadius = '5px';
    divResults.style.cursor = 'pointer';
    divResults.style.width = '200px';
    switch(operator) {
        case '+':
            res = num1 + num2; 
            break;
        case '-':
            res =  num1 - num2;
            break;
        case '*':
                res = num1 * num2;
                break;
        case '/':
            if(num2 != 0){            
                res = num1 / num2; 
                break;
            } else {
                alert('На ноль делить нельзя');
                return;
            }
    }
    const result = document.getElementById('result');
    result.innerText = res;
  
    divResults.textContent = res;
    document.body.appendChild(divResults);

    divResults.addEventListener('click', () => {
        document.body.removeChild(divResults);
      });
  }
  
  button.addEventListener('click', calc);