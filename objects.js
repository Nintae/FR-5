const phoneBook = {
  list: {
    "Elena Stepanovna": 213456789,
    "Elizaveta Panina": 123456789,
    "Vadim Petrov": 987654321,
  },
  log() {
    console.log(this.list);
  },
  add(name, number) {
    this.list[name] = number;
  },
  remove(name) {
    delete this.list[name];
  },
};
for (const name in phoneBook.list) {
  console.log(name);
  console.log(phoneBook.list[name]);
}

phoneBook.remove("Elena Stepanovna");
phoneBook.list["Vadim Petrov"] = 123456789;
phoneBook.add("Ivan Ivanov", 456789123);
