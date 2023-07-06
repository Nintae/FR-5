function showVerticalMessage(str) {
  if (str.at(0) === 's') {
    console.log(str[0].toUpperCase());
  } else {
    console.log(str.at(0));
  }
  let slicedStr = str.slice(0, 7);
  for (let i = 1; i < slicedStr.length; i++) {
    console.log(str.at(i));
  }
}

showVerticalMessage('strada');
console.log(`\n`);
showVerticalMessage('javajscript');
