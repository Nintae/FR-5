const phoneBook = {
    list:{
      "mama": 987654,
      "papa": 1325446,
      "Vasya Petrov": 123456
    },
    add(name, number) {
      this.list[name] = number;
    },
    del(name) {
      delete this.list[name];
    },
  };
  
  for (const slovo in phoneBook.list) {
    console.log(`${slovo} - ${phoneBook.list[slovo]}`);
  };