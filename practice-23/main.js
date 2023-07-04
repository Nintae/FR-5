function showVerticalMessage(str) {
  for (let i = 0; i < str.length; i++) {
    if (str.length > 7 || str[0] === "s") {
      str = str.slice(0, 6);
      str = str[0].toUpperCase() + str.slice(1);
    }
    console.log(str[i]);
  }
  return;
}

console.log(showVerticalMessage("strada"));
