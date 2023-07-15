function showVerticalMessage(str) {
    if (str[0] == "s") {
      result = str[0].toUpperCase() + str.substring(1, 7);
    } else {
      result = str.substring(0, 7);
    }
    for (let char of result) {
        console.log(char);
    };
};

showVerticalMessage("strada");