function showVerticalView(word){
  word = word.slice(0,7);
  for (let char in word){
    if (char === '0'){
      if (word[char]=== 's'){
        console.log(word[char].toUpperCase())
        // continue;
      }
    }
    console.log(word[char])
  }
}

showVerticalView('ssuperrrrrrrrrrrr');