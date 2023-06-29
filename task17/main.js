
const phoneBook = {
	list: {
		"John": 123456789,
		"Jane Doe": 987654321,
		"Jim Smitch": 111111111
	},
	add(name, number) {
		this.list[name] = number;
	},
	delete(name) {
		delete this.list[name];
	}
};
phoneBook.add("Sarah Jonson", 123123123);
phoneBook.delete("John");



for (const name in phoneBook.list) {
	const number = phoneBook.list[name];
	console.log(`${name} - ${number}`);
};

