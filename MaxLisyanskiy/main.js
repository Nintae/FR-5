function showVerticalMessage(str) {
  let result = "";
  let count = 0;
  const interval = str.length > 6 ? 7 : str.length;

  while (count < interval) {
    result +=
      count === 0 && str[0] === "s"
        ? `// ${str[count].toLocaleUpperCase()}`
        : `\n// ${str[count]}`;
    count++;
  }

  return result;
}

console.log(showVerticalMessage("strada"));
console.log(showVerticalMessage("strada-frontend"));
