let userFio = { name: "John", forname: "Smith" };

let userDate = {number: 89999999};
  
let FullDateUsers = Object.assign({}, userFio, userDate);

console.log(FullDateUsers);
