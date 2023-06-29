const phoneBook = {
  contacts: {
    "John": "1-251-789",
    "Ann": "2-566-754",
    "Jane": "5-222-543",
    "Alex": "2-321-643"
 },
add(name, number) {
  this.contacts[name] = number;
}
};

for (const name in phoneBook.contacts) {
console.log(name); 
console.log(phoneBook.contacts[name] ); 
}

phoneBook.add("Sarah Johnson", 123123123);

const fullName = "Jane"

console.log(phoneBook.contacts[fullName])
console.log(phoneBook.contacts.Jane)
delete phoneBook.contacts["Ann"];
phoneBook.log()
