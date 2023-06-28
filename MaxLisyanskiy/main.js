const contactList = {
  mom: "+79111111111",
  dad: "+79222222222",

  add(key, value) {
    this[key] = value;
    console.log(`Added new contact - ${key}!`);
  },

  delete(key) {
    if (this[key]) {
      delete this[key];
      console.log("Delete success!");
    } else {
      console.error("Delete failed!");
    }
  },

  isThereContact(key) {
    return key in this;
  },

  log() {
    for (const key in this) {
      typeof this[key] === "string" && console.log(`${key} - ${this[key]}`);
    }
  },
};

contactList.add("brother", "+79333333333");

contactList.delete("brother"); // success
contactList.delete("sister"); // failed

console.log(contactList.isThereContact("mom")); // true
console.log(contactList.isThereContact("brother")); // false

contactList.log();
