function showVerticalMessage(name) {
  if ((name.slice(0, 1) == 's' && name.length <= 7) || name.length >= 7) {
    for (let str of name[0].toUpperCase() + name.slice(1)) {
      console.log(str);
    }
  } else {
    console.log('error');
  }

  return name;
}
showVerticalMessage('strada');
