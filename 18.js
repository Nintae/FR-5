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
  
  
  let clone = {};

  for (let key in phoneBook) {
    clone[key] = phoneBook[key];
  }

  let permissions1 = { canView: true };
  let permissions2 = { canEdit: true };

  Object.assign(clone, permissions1, permissions2);

  console.log(clone)