// function showVerticalView(word){
//   word = word.slice(0,7);
//   for (let char in word){
//     if (char === '0'){
//       if (word[char]=== 's'){
//         console.log(word[char].toUpperCase())
//         continue;
//       }
//     }
//     console.log(word[char])
//   }
// }

// showVerticalView('ssuperrrrrrrrrrrr');

const showVerticalMessage = (str) => {
  if (str.charAt(0) === "s") {
    str = str.charAt(0).toUpperCase() + str.slice(1);
  }

  if (str.length > 7) {
    str = str.slice(0, 7);
  }

  for (let i = 0; i < str.length; i++) {
    console.log(str.charAt(i));
  }
};

showVerticalMessage("situation");