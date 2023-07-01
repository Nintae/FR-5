// СТРЕЛОЧНАЯ ФУНКЦИЯ #1

const checkAge = (age) => {
	if (age < 18) {
		return ('you are not allowed');
	}
	return ('you are welcome!');
}

checkAge(4);

// СТРЕЛОЧНАЯ ФУНКЦИЯ #2

const ADD = 'add';
const MULTI = 'multi';
const SUBTRACT = 'subtract';

let сalc = (operation, a, b) => {
	switch (operation) {
		case ADD:
			return Number(a) + Number(b);
		case MULTI:
			return Number(a) * Number(b);
		case SUBTRACT:
			return Number(a) - Number(b);
		default:
			return ("Нет таких значений");
	}
};

console.log(сalc(MULTI, 27, '27'));
console.log(сalc(ADD, '23', 23));
console.log(сalc(SUBTRACT, 7, true));
console.log(сalc('none', 1, 1));

// СТРЕЛОЧНАЯ ФУНКЦИЯ #3

let sum = (a, b) => {
	if (!a || !b) {
		return undefiend;
	}
	return a * b;
}

sum(23, 23); 