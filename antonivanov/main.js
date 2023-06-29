const phoneBook = {
  list: {
    "Roman": "Shrek",
    "Sergei": "Master Jedi",
    "Ramiz": "King",
  },
};

let users = {
  name: "Sasha",
  sizes: {
    height: 182,
    width: 50
  }
};


const phoneBookCopy = phoneBook; // копируется только ссылка 
const phoneBookCopy1 = Object.assign({}, phoneBook); // только если свойства состоят из примитивных типов данных
const usersCopy = structuredClone(users); // работает только в новых браузерах (глубокое копирование)


// Есть ещё вариант .cloneDeep(obj) из Lodash, пока не делал из-за необходимости подключения (глубокое клонирование)

usersCopy["Denis"] = "Kiborg";
phoneBookCopy1["Yuri"] = "Monster";


console.log(phoneBook);
console.log(phoneBookCopy);
console.log(usersCopy);