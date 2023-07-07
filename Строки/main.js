function showVerticalStr(str) {
	let newStr = str.slice(0, 7)
	if (str.charAt(0) === 's') {
		newStr = str.charAt(0).toUpperCase() + str.slice(1)
	}
	for (const char of newStr) {
		console.log(char)
	}
}

showVerticalStr('unusualtext')
showVerticalStr('stradaaa')
