const contactFromTelegram = {
	list: {
		"Mother": 4815162342,
		"Father": 1170080090,
		"Sister": 2323232323
	},
	add(name, number) {
		this.list[name] = number;
	},
	delete(name) {
		delete this.list[name];
	}
};

contactFromTelegram.add("Grandmother", 8888888888);
console.log(contactFromTelegram.list['Grandmother']);

contactFromTelegram.delete("Father");
console.log(contactFromTelegram.list);

for (const name in contactFromTelegram.list) {
	console.log(name, '-' ,contactFromTelegram.list[name]);
}