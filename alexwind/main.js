// Метод массива ForEach проходит по всем элементам массива.

// const users = ['Jane', 'Ann', 'Ben'];

// users.forEach(user => {
//     console.log(user);
// });

                        // PRINTING

// const NumbersForPrinting = ['1', '2', '3', '4'];

// const PrintNumber = () => {
//     NumbersForPrinting.forEach(user => {
//         console.log('Number is ' + user + '\n')
//     })
// }

// PrintNumber(NumbersForPrinting);

                        // SEARCHING

                        // find method 

// const searchingPerson = [
//     {name : 'Jane',  age: 15},
//     {name : 'Ann',   age: 20},
//     {name : 'Ben',   age: 25},
// ];

// const foundPerson = searchingPerson.find(person => person.name === 'Jane');

// console.log(foundPerson);


                        // findIndex method поиск индекса по определенному условию.

// const searchingIndex = [1, 3, 4, 5, -1];

// const foundIndex = searchingIndex.findIndex(index => index < 0);

// console.log(foundIndex);

                        // indexOf method поиск индекса конкретного элемента.

// const searchingIndexOf = ['Jane', 'Ann', 'Ben', 'Ann', 'Jane'];

// const SecondFoundIndexOf = searchingIndexOf.indexOf('Ann', 2); // 2 есть номер элемента в массиве.

// console.log(SecondFoundIndexOf);

                        //includes -> проверка на наличие в массиве. Возвращает true если нашел false если не нашел.


// const IncludingPerson = ['cat', 'dog', 'elephant', 'tiger', 'lion'];

// const IncludedPersonality = IncludingPerson.includes('tiger');

// console.log(IncludedPersonality);

                        //filter фильтрует элементы по заданным параметрам

// const FilteringAnimals = ['cat', 'dog', 'elephant', 'tiger', 'lion'];

// const FilterLongWords = FilteringAnimals.filter(animal => animal.length > 3)

// console.log(FilterLongWords)

// const users = [
//     { name: 'Ivan', age: 18 },
//     { name: 'Petr', age: 25 },
//     { name: 'Anna', age: 20 }
//   ];
  
//   const adults = users.filter(user => user.age > 18);
//   console.log(adults); // [{ name: 'Petr', age: 25 }, { name: 'Anna', age: 20 }]

                            //map применяет функцию ко всем элементам массива.

// const animals = ['cat', 'dog', 'dinosaur', 'elephant'];

// const animalsToUpper = animals.map(word => word.toUpperCase());

// console.log(animalsToUpper);

// const users = [
//     { name: 'Ivan', age: 18 },
//     { name: 'Petr', age: 25 },
//     { name: 'Anna', age: 20 }
//   ];

//   const userNames = users.map(user => user.name)

//   console.log(userNames)

                        //sort - сортирует элементы массива по заданным параметрам

// const number = [1, 11, -2, 3, 3, -10];

// const SortedNumbers = number.sort((a, b) => a - b);

// console.log(SortedNumbers);

                        //concat соединяет две строчки.

// const animals_1 = ['cat', 'dog'];
// const animals_2 = ['elephant', 'mouse'];

// let concatIt = animals_1.concat(animals_2);

// console.log(concatIt);

                        //split делит разделяет строчку по заданному параметру

// const animals = 'cat,dog,elephant';

// const splitIt = animals.split(',')

// console.log(splitIt);

                        // joit соединяет элементы массива с помощью заданного 

// const animals_3 = ['cat', 'dog', 'elephant'];

// const joinIt = animals_3.join('-');

// console.log(joinIt);

