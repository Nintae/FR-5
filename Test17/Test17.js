const phoneBook = {
    list :{
    "John": 123456789,
    "Jane Doe": 987654321,
    "Jim Smith": 111111111
  },
  add(name, number) { 
    this.list[name] = number; 
  },
  
    deleate(name) {
       delete (this.list [name]);
  }
};

phoneBook.add("Sarah Johnson", 123123123);
console.log(phoneBook.list['Sarah Johnson']);
phoneBook.deleate("Jim Smith", 111111111);
console.log(phoneBook.list['Jim Smith']);
 console.log(phoneBook.list);