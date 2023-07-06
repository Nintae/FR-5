const number = [1, 2, 3];

number.forEach(
    number => {
        console.log(`Number is ${number}`)
    }
)

const arrAnimal = ['cat', 'dog', 'elephant', 'tiger', 'lion'];
const searchAnimal = arrAnimal.find(animal => animal.length > 7);
console.log(searchAnimal);

const minArray = [1, 11, -2, 3, -10, 4];
const negNumbers = minArray.filter(number => number < 0);
console.log(negNumbers);

const mapArr = [1, 11, -2, 3, -10, 4];
const rdyMapArr = mapArr.map(el => Math.abs(el));
console.log(rdyMapArr);

const sortArr = [1, 11, -2, 3, -10, 4];
const afterSortArr = sortArr.sort((a,b) => b - a );
console.log(afterSortArr);