function string(stringPrompt) {
  if (stringPrompt.length <= 7 && stringPrompt[0] === 's') {
    let upper = stringPrompt[0].toUpperCase() + stringPrompt.slice(1);
    for (let i = 0; i <= upper.length; i++) {
      console.log(upper[i]);
    }
  } else if (stringPrompt.length <= 7) {
    for (let i = 0; i <= stringPrompt.length; i++) {
      console.log(stringPrompt[i]);
    }
  } else {
    for (let i = 0; i <= 6; i++) {
      console.log(stringPrompt[i]);
    }
  }
}
string('Stradagh');
