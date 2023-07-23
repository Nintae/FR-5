// ОСНОВНАЯ ЗАДАЧА:

function buildFun(n) {

	var res = []

	for (let i = 0; i < n; i++) {
		res.push(function () {
			return i
		})
	}
	return res
}

// БОНУСНАЯ ЗАДАЧА:

function getAverage(marks) {

	var sum = 0;
	for (let i = 0; i < marks.length; i++) {
		sum += marks[i];
	}
	let average = sum / marks.length;
	return Math.floor(average);
};