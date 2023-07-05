function showVerticalMessage(word) {
  for (let i = 0; i < word.length & i < 7; i++) {
      if (i === 0 & word[i] === 's') {
        console.log(word[i].toUpperCase())
      } else {
        console.log(word[i])
      }
  }
}

showVerticalMessage('stradaasfaadsadsasd')