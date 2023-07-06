//задача 1

const numb1 = 'Number is '
const number =[1, 2, 3, 4, 5]
number.forEach(numb => {
    console.log(numb1 + `${numb}`);
});



//задача 2

  const animals = ['cat', 'dog', 'elephant', 'tiger', 'lion'];
  const animals7 = animals.find(animal=> animal.length>7);
  console.log(animals7);


// задача 3

  const number = [1, 11, -2, 3, -10, 4];
  const negativeNumber = number.filter(numb => numb<0);
  console.log(negativeNumber);



// задача 4
  
    const number = [1, 11, -2, 3, -10, 4];
    const absoluteNumbers = number.map(numb => Math.abs(numb));
    console.log(absoluteNumbers);




// задача 5

const number = [1, 11, -2, 3, -10, 4];
const sortedNumb = number.sort((numb1, numb2) => numb2-numb1);
console.log(sortedNumb);

