function toVerticalString(str) {
	let newString = str.slice(0, 7)
	if (str[0] === 's') {
		newString = str[0].toUpperCase() + str.slice(1, 7) + '\n'
	}
	for (let char of newString) {
		console.log(char)
	}
}

toVerticalString('stradaaaa')
toVerticalString('textupperthan7')
