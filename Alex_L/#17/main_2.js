const phoneBook = {
  list: {
    John: 123456789,
    "Jane Doe": 987654321,
    "Jim Smith": 111111111,
  },

  add(name, number) {
    this.list[name] = number;
  },

  delete(name) {
    delete this.list[name];
  },
};

phoneBook.add("Sarah Jonson", 8888899999);
phoneBook.delete("John");

for (const name in phoneBook.list) {
  console.log(`(${name} - ${phoneBook.list[name]})`);
}
