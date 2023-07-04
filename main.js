const phoneBook = {
    list:{
      "mami": 93143,
      "papi": 32499,
      "olala": 91890
    },
    add(name, number) {
      this.list[name] = number;
    },
    del(name) {
      delete this.list[name];
    },
  };
  
  phoneBook.add('sveta', 58829);
  console.log(phoneBook.list);
  
  phoneBook.del('olala');
  console.log(phoneBook.list);
  
  for (const name in phoneBook.list) {
    console.log(`${name} - ${phoneBook.list[name]}`);
  };
  
  
 
  
  
  
  
  
  

  
  
  
  
  



















