const phoneBook = {
  list: {
    Dana: 9139640734,
    Aleksey: 9990338453,
    Iren: 9997714674,
  },
  log() {
    console.log('its a phonebook!');
    console.log(this.list);
  },
  add(name, number) {
    this.list[name] = number;
  },
  remove(name) {
    delete this.list[name];
  },
};
phoneBook.log();
phoneBook.add('Ivan', 7054885688);
phoneBook.list['Iren'] = 9954547146;
phoneBook.remove('Aleksey');
console.log(phoneBook.list.Dana);
console.log(phoneBook.list['Iren']);
console.log('Ivan' in phoneBook.list);
console.log('Aleksey' in phoneBook.list);
console.log(phoneBook.list);

for (const name in phoneBook.list) {
  console.log(`${name} - ${phoneBook.list[name]}`);
}
