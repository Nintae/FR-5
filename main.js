function showVerticalMessage(string) {
	const prefix = "// ";
	if (!string)
		return console.log("Напишите слово.");
	if (string[0] === 'S' || string[0] === 's') {
		console.log(prefix + string[0].toUpperCase());
	} else {
		console.log(prefix + string[0].toLowerCase());
	}
	for (let i = 1; i < 6; i++)
		console.log(prefix + string[i].toLowerCase());
}
showVerticalMessage('strada');