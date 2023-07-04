function showVerticalMessage (value) {
    value = value[0].toUpperCase() + value.slice(1,7);
    for (string = 0; string < value.length; string++) {
        console.log(`${value[string]}\n`)
    }
}

showVerticalMessage("strada");

