function changeSymbolUpperCase(str) {
  if (str.charAt(0) == 's') {
    return str[0].toUpperCase() + str.slice(1);
  } else {
    return str;
  }
};

function showSevenSymbols(str) {
  if (str.length > 7);
  return str.slice(0, 7);
};

function showVerticalMessage(str) {
  str = showSevenSymbols(str);
  str = changeSymbolUpperCase(str);

  for (let char of str) {
    console.log(char);
  }
};

console.log(showVerticalMessage('strada789'));
