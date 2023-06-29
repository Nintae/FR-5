// let user = {name : 'Jon'};

// let permissions1 = { canView: true };

// let permissions2 = { canEdit: true };

// // копируем все свойства из permissions1 и permissions2 в user
// Object.assign(user , permissions1, permissions2);

// console.log(user)


let user = {
    name : 'Deril',
    sizes : {
        height : 183,
        width : 47
    }
}

let clone = Object.assign({}, user);

console.log(user.sizes === clone.sizes)

user.sizes.width++

console.log(clone.sizes.width)

// Объекты, объявленные как константа, могут быть изменены