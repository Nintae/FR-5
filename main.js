function checkTypeOf(input) {
	const checkNum = Number.isFinite(input);
	const checkNan = Number.isNaN(input);
	const checkFin = input !== Infinity;
	const checkEmp = input === "";
	const checkNul = input === null;
	const checkArr = Array.isArray(input);
	const mgUnd = "— не определено.";
	const mgNum = "— числовой тип Number.";
	const mgNan = "— специальное числовое значение, как правило в результате ошибки.";
	const mgInp = "— специальный числовой тип +Infinity.";
	const mgInm = "— специальный числовой тип -Infinity.";
	const mgEmp = "— пустая строка, значение не определено (Undefined).";
	const mgStr = "— строковое значение String.";
	const mgBoo = "— логический тип Boolean (true/false).";
	const mgBig = "— специальный числовой тип Bigint.";
	const mgNul = "— object - который не совсем Object.";
	const mgArr = "— массив";
	const mgObj = "— Object – особенный объект.";
	const mgFun = "— функция.";
	const mgSym = "— символ.";
	const mgDef = "— тип данных не распознан.";

	let typeOf = {
		undefined: mgUnd,
		number: checkNum ? mgNum : checkNan ? mgNan : checkFin ? mgInm : mgInp,
		string: checkEmp ? mgEmp : mgStr,
		boolean: mgBoo,
		bigint: mgBig,
		object: checkNul ? mgNul : checkArr ? mgArr : mgObj,
		function: mgFun,
		symbol: mgSym,
		default: mgDef,
	};
	let type = typeof input;
	let message = typeOf[type];
	console.log(input, message);
}

checkTypeOf(6464+6464);
checkTypeOf(5/0);
checkTypeOf(5/-0);
checkTypeOf(5464n);
checkTypeOf(464/"error");
checkTypeOf(null);
checkTypeOf(undefined);
checkTypeOf('text');
checkTypeOf('');
checkTypeOf(5>4);
checkTypeOf(5<4);
checkTypeOf(Array());
checkTypeOf(Math);
checkTypeOf(atob);
checkTypeOf(Symbol());