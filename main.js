function showVerticalMessage(string) {
	const word = !string ? "" : string;
	const checkL = word[0] === 'S' || word[0] === 's';
	const wordLh = word.length;
	const prefix = "// ";
	const firstL = prefix + word[0];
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
showVerticalMessage();
showVerticalMessage('strada');
showVerticalMessage('');
showVerticalMessage('sTRADA123');
showVerticalMessage('');
showVerticalMessage('ONE');