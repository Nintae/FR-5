const showVerticalMessage = (str) => {
  if (str.charAt(0).toLowerCase() === "s") {
    str = str.charAt(0).toUpperCase() + str.slice(1);
  }

  if (str.length > 7) {
    str = str.slice(0, 7);
  }

  for (let i = 0; i < str.length; i++) {
    console.log(str.charAt(i));
  }
};

showVerticalMessage("situation");
