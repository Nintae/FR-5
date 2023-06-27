function checkTypeOf(input) {
	let typeOf = {
		undefined: "— не определено.",
		number: Number.isFinite(input) ? "— числовой тип Number." :
			Number.isNaN(input) ? "— специальное числовое значение, как правило в результате ошибки." :
				input !== Infinity ? "— специальный числовой тип -Infinity." : "— специальный числовой тип +Infinity.",
		string: input === "" ? "— пустая строка, значение не определено Undefined." : "— строковое значение String.",
		boolean: "— булевый (логический - true/false) тип Boolean.",
		bigint: "Bigint — специальный числовой тип.",
		object: input === null  ? "— object - который не совсем object.":
			Array.isArray(input) ? "— массив" : "— object – особенный объект.",
		function: "— функция.",
		symbol: "— символ."
	};

	let type = typeof input;
	let message = typeOf[type];
	console.log(input, message);
}

checkTypeOf(6464);
checkTypeOf(5/0);
checkTypeOf(5/-0);
checkTypeOf(5464n);
checkTypeOf('text');
checkTypeOf('');
checkTypeOf(null);
checkTypeOf(undefined);
checkTypeOf(Math);
checkTypeOf(Symbol());
checkTypeOf(alert);
checkTypeOf(5>4);
checkTypeOf(5<4);
checkTypeOf(Array());