const phoneBook = {
  list: {
    "Artem": 11111,
    "Marina": 22222,
    "Anton": 33333,
  },
  add(name, number) {
    this.list[name] = number;
  },
  remove(name) {
  delete this.list[name];
  },
  log() {
    for (const name in phoneBook.list) {
      console.log(name, "-", phoneBook.list[name]);
    }
  },
};

phoneBook.add("Vlad", 444444);
phoneBook.remove("Artem");
phoneBook.log();