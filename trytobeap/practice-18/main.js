// ________________________вложенное клонирование________________________
console.log('________________________вложенное клонирование________________________');

let user2 = {
    name: "John",
    sizes: {
      height: 182,
      width: 50
    }
};

function deepCopyObj(copyObj, Obj) {
    lengthObj = Object.keys(user2).length
    for (let key in Obj) {
        if (typeof(Obj[key]) == Object) {
            deepCopyObj(Obj);
        } else {
            copyObj[key] = Obj[key];
            lengthObj--;
            if (lengthObj == 0) {
                break;
            };
        }
    }
}

function deepLog(obj) {
    for (let key in obj) {
        console.log(key, obj[key]);
    }
}

clone_obj = {};

deepCopyObj(clone_obj, user2);
deepLog(clone_obj);