// дан массив строк `['cat', 'dog', 'elephant', 'tiger', 'lion']`.
// найдите первое слово длиной больше 7 символов и выведите его в консоль


const animals = ['cat', 'dog', 'elephant', 'tiger', 'lion'];
const longestWord = animals.find(word => word.length >= 7);
console.log(longestWord);