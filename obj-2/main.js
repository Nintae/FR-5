const phoneBook = {
	list:{
		"John": 123456789,
		"Jane Doe": 987654321,
		"Jim Smith": 11111111111,
	},

	add(name, number){
		this.list[name] = number;
	},

	changeObj(name, number){
		if(name in phoneBook.list){
			this.list[name] = number;
		}
		else{
			console.log(`The key with this name: '${name}' is not exist`)
		}
	},

	checkExist(name){
		if(name in this.list){
			console.log(`The object is exist! here is the value: ${this.list[name]}`)
		}
		else{
			console.log("The object is not exist")
		}
	},

	showList(){
		for(const name in this.list){
			console.log(`${name}: ${this.list[name]}`);
		}
	},

	deleteObj(key){
		delete this.list[key];
	}
}



phoneBook.add("Dwayne Jonson", 5555555);
phoneBook.changeObj("Jim Smit", 99999999);
phoneBook.deleteObj("John")
phoneBook.showList();
phoneBook.checkExist("John");