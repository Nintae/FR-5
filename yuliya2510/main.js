const phoneBook1 = {
  list: {
    Adam: 123456789,
    Adrian: 987654321,
    Samantha: 145643111,
  },
  add(name, number) {
    this.list[name] = number;
  },
  delete(name) {
    delete this.list[name];
  },
};
phoneBook1.add("Stan Jonson", 898989898);
phoneBook1.delete("Adam");
console.log(phoneBook1);

const phoneBook2 = {
  list: {
    Adam: 123456789,
    Adrian: 987654321,
    Samantha: 145643111,
  },
};
for (const name in phoneBook2.list) {
  console.log(name + "-" + phoneBook2.list[name]);
}
