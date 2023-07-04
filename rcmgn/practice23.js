function capitalizeFirstLetter(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}


function showVerticalMessage(str) {
  if (str[0] == 's') str = capitalizeFirstLetter(str)
  for (let index in str) {
    if (index > 6) break
    console.log(str[index])  
  }
}


showVerticalMessage('strada')
console.log()
showVerticalMessage('java script')
console.log()
showVerticalMessage('react')
console.log()
