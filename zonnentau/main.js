const phoneBook = {
	list:{
		"John": 123456789,
		"Jane Doe": 987654321,
		"Jim Smith": 11111111111,
	},

	add(name, number){
	    if (!this.checkExist(name)){
	        this.list[name] = number;
	    }
	},
	
	deleteObj(name){
		delete this.list[name];
	},

	change(name, number){
	    if (this.checkExist(name)){
	        this.list[name] = number;
	    }
	},

	checkExist(name){
	    return name in this.list;
	},

	showList(){
		for(const name in this.list){
			console.log(`${name}: ${this.list[name]}`);
		}
	}
}

phoneBook.add("Jeremy", 123456);
phoneBook.change("Jane Doe", 567891);
phoneBook.deleteObj("John")
phoneBook.showList();
console.log(phoneBook.checkExist("John"));