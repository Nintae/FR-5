function showVerticalMessage(string) {
	if (!string ? "" : string) {
		console.log("//", string[0] === 'S' || string[0] === 's' ? string[0].toUpperCase() : string[0].toLowerCase());
		for (let i = 1; i < Math.min(string.length, 7); i++)
			console.log("// " + string[i].toLowerCase());
	} else {
		return console.log("Напишите слово.")
	}
}
showVerticalMessage('Strada');
showVerticalMessage(``);
showVerticalMessage('sTRADA123');
showVerticalMessage('');
showVerticalMessage('strada1/ONE');
showVerticalMessage();
showVerticalMessage('ONE');