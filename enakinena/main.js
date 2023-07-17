// let guestList = "Guests: \n *John\n *Pete\n *Mary";

// alert(guestList);

// let guestList2 = `Guests:
// * John
// * Pete
// * Mary`;

// alert(guestList2);

/*

let str1 = "Hello\nWorld";
console.log(str1);

let str2 = `Hello
World`;
console.log(str2);

console.log(str1 == str2);

*/

// console.log(`My\n`.length);

// let str = "Hi";

// str = "h" + str[1];

// console.log(str);

// console.log("InterFace".toLowerCase()); // текст из всех больших букв
// console.log("InterFace".toUpperCase()); // текст из всех маленьких букв
// console.log("InterFace"[0].toUpperCase()); // 1-ая буква текста заглавная

/*

let anyText = "'Hello' world";
console.log(anyText);

let anyTwoText = "Hello \\ World";
console.log(anyTwoText);

console.log(anyText.charAt(1)); // H

*/

// let omyText = "Hello World";
// console.log(omyText[omyText.length - 1]); // вывел последний символ. Строка считается от [0]

// Изменение строк

/*

let omyTextTwo = "He";

omyTextTwo = omyTextTwo[0] + "i";
console.log(omyTextTwo);

*/

// Изменение регистра символов

/*

let enyText = "Hello World";
console.log(enyText.toUpperCase()); // HELLO WORLD
console.log(enyText.toLowerCase()); // hello world
console.log(enyText[0].toLowerCase()); // "h" - нижний регистр

*/

// Поиск подстроки

/*

let anyText =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod Lorem tempor.";

console.log(anyText.indexOf("Lorem")); // слово обнаружено с 12 символа
console.log(anyText.indexOf("Lorem", 13)); // указав второй параметр, игнорируем первые 13 символов.

console.log(anyText.includes("Lorem", 72)); // Если есть слово Lorem - нам вернётся true, если нет - false

*/

// Получение подстроки

/*

let anyText =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod Lorem tempor.";

console.log(anyText.slice(0, 11)); // orem ipsum - 11 индекс не включается в строку вывода.

*/

function showVerticalMessage(str) {
  let newString = str.slice(0, 9);
  if (newString[0] === "s") {
    newString = newString[0].toUpperCase() + newString.slice(1, 9);
  }

  for (let char of newString) {
    console.log(char);
  }
}

showVerticalMessage("stradalec");
