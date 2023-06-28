const chat = {
	list: {
		"alex lesley": 76647847666478476,
		"Alexander Lennikov": 76647847678647847,
		"Alexander Winduke": 76478476664784766,
		"Anton Ivanov": 76647847666478476,
		"Banan": 76647847678647847,
		"byka":  34346564,
	},
	log () {
		console.log(this.list);
	}
};
chat.log();
console.log(chat.list);
chat.log();
console.log(chat);
chat["byka"] = +76647847678647847;
chat.log();
console.log(chat);
delete chat["byka2"];
chat.log();
console.log(chat);
console.log(chat.list);