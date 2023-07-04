showVerticalMessage("strada");

function showVerticalMessage(string) {
  if (string[0] === "s") {
    console.log("//" + " " + string[0].toLocaleUpperCase());
    for (let a of string.slice(1, 7)) {
      console.log("//" + " " + a);
    }
  } else {
    for (let a of string.slice(0, 7)) {
      console.log("//" + " " + a);
    }
  }
}
