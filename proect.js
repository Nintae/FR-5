function Vertical(str) {
  if (str[0] === "s") {
    str = str[0].toUpperCase() + str.slice(1);
  } else {
    str = str;
  }
  if (str.length > 7) {
    str = str.slice(0, 7);
  } else {
    str = str;
  }
  for (let char of str) {
    console.log(char);
  }
}
