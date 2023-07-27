let classTest = document.querySelector('.my_class');
let stylesTest = getComputedStyle(classTest);

console.log(classTest);
classTest.className = 'new_class'; //меняем класс
console.log(classTest);

classTest.classList.add('add_class'); //добавляем
classTest.classList.remove('new_class'); //удаляем
// classTest.classList.toggle('add_class'); //пустой класс
console.log(classTest);
console.log(classTest.classList.contains('add_class'));
console.log(classTest.classList.contains('new_class'));

classTest.style.backgroundColor = 'blue';
classTest.style.fontSize = '32px';

console.log(stylesTest.backgroundColor, stylesTest.fontSize);