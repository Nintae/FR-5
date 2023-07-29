

const button = document.querySelector('#complite')
button.addEventListener('click',calc)
function calc() {
    let resultat;
    
    let tab1 = Number(document.getElementById("1").value);
    let tab2 = Number(document.getElementById("2").value);
    let operation= document.getElementById("operation").value;
    console.log(tab1,tab2,operation)
    
    switch(operation) {
    case '+':
        resultat = tab1 + tab2;
        break;
    case '-':
        resultat = tab1 - tab2;
        break;
    case '*':
        resultat = tab1 * tab2;
        break;
    case '/':
        resultat = tab1 / tab2;
        break;

}
document.getElementById('resultat').textContent = resultat;
}
calc();


