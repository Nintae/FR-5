const contactList = {
  mom: "+79111111111",
  dad: "+79222222222",
};

// add
contactList.brother = "+79333333333";
contactList["my sister"] = "+79444444444";

// update
contactList.mom = "89111111111";
contactList.dad = {
  name: "Alex",
  phone: "+79222222222",
};

// delete
delete contactList.brother;
delete contactList["my sister"];
