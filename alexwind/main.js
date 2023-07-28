


const GetDivs = document.querySelectorAll('div')
console.log(GetDivs);
const Btn = document.getElementById('Btns');
const BtnPull = document.getElementById('Btn_pull');
const ParentDiv = document.getElementById('parent');

const addDiv = () => { 


    const newElement = document.createElement('p');
    console.log(newElement);
    newElement.textContent = 'Hi hi ';
    ParentDiv.appendChild(newElement);

}

const delDiv = () => { 
    
    const newElement = document.querySelectorAll('p');
    ParentDiv.removeChild(newElement);

}


Btn.addEventListener('click', addDiv)


BtnPull.addEventListener('click', delDiv)


