const telegramBook = {
  list: {
    Артём: "@qvshew",
    Константин: "@fcras",
    Александра: "@pdrbay",
    Андрей: "@andreeyy",
  },
  add(name, tag) {
    this.list[name] = tag;
  },
  remove(name, tag) {
    delete (this.list[name]);
  },
  log() {
    console.log(telegramBook);
  },
};

delete telegramBook.list["Андрей"];
telegramBook.list["Анатолий"] = "@bdfhsss";
console.log(telegramBook);
telegramBook.add("Повсикакий", "@christoforoff");
telegramBook.remove("Артём", "@qvshew");
telegramBook.remove("Александра", "@pdrbay");
telegramBook.log();

for (const name in telegramBook.list) {
  console.log(name + " - " + telegramBook.list[name]);
}