function showVerticalMessage(string) {
  if (string[0] === "s") {
    string = string[0].toUpperCase() + string.slice(1, 7);
  } else {
    string = string.slice(0, 7);
  }
  for (letter of string) {
    console.log(`//${letter}`);
  }
}

showVerticalMessage("strada");
