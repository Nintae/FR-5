function showVerticalMessage(string) {
	const checkL = string[0] === 'S' || string[0] === 's';
	const wordLh = string.length;
	const prefix = "// ";
	const firstL = prefix + string[0];
	const retLet = 7;

	if (!string) return console.log("Напишите слово.");
	if (checkL) {
		console.log(firstL.toUpperCase());
	} else {
		console.log(firstL.toLowerCase());
	}
	for (let i = 1; i < (wordLh < retLet ? wordLh : retLet); i++)
		console.log(prefix + string[i].toLowerCase());
}
showVerticalMessage('strada');
showVerticalMessage('sTRADA123');