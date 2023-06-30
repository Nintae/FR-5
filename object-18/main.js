let user = {
  list: { 
    "teacher": 12345,
    "gym teacher": 54321,
    "director": 111111,
  },
  
};

const cloneUser = Object.assign({}, user) 

cloneUser.list['director'] = 333333; 


console.log(user.list) 
console.log(cloneUser.list)




// deep clone
const _ = require('lodash');

const mainObject = {
  list: {
  user: 'Admin',
  user2: 'Worker',
  }
  
};

const cloneObj = _.cloneDeep(mainObject)
cloneObj.list['user'] = 'Director'

console.log(mainObject)
console.log(cloneObj)





// object clone use cycle for(... in ...)

let a = {
  'user': 4444,
}

let b = {};

for(let key in a){
  b[key] = a[key];
}

b['user'] = 999999

console.log(a)
console.log(b)

