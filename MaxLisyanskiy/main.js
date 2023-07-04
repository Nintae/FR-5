function showVerticalMessage(str) {
  let result = "";
  let count = 0;
  const interval = str.length > 6 ? 7 : str.length;

  while (count < interval) {
    result +=
      count === 0 && str.startsWith("s")
        ? `// ${str[count].toLocaleUpperCase()}`
        : `\n// ${str[count]}`;
    count++;
  }

  console.log(result);
}

showVerticalMessage("strada");
showVerticalMessage("strada-frontend");
