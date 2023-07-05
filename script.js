function wordInColumn (word) {
  for (let k in word) {
    if (k == 0 && word[k] === 's'){
      console.log(word[k].toUpperCase());
    } else if (k < 7) {
      console.log(word[k])
    } 
  }
}