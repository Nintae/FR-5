function showVerticalMessage(word) {
	let str = word;

	if (str[0] == 's') {
		console.log('S');
		for (var i = 1; i < 7; i++) {
			console.log(str.charAt(i));
		}
	} if (str[0] !== 's') {
		for (var i = 0; i < 7; i++) {
			console.log(str.charAt(i));
		}
	}
};

showVerticalMessage('Stanislav');