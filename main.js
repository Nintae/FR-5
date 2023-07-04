function showVerticalMessage(string) {
	const checkL = string[0] === 'S' || string[0] === 's';
	const prefix = "// ";
	const firstL = prefix + string[0];
	if (!string)
		return console.log("Напишите слово.");
	if (checkL) {
		console.log(firstL.toUpperCase());
	} else {
		console.log(firstL.toLowerCase());
	}
	for (let i = 1; i < 6; i++)
		console.log(prefix + string[i].toLowerCase());
}
showVerticalMessage('strada');