const list = {
    'Max' : 91203912039012,
    'Michael' : 12312390,
    'Steve' : 999999,
    'Ekaterina' : 12312312,
}

const teltegram =  {
    
    list,
    
    print() {
        for (let key in this.list) {
            console.log(`${key} - ${this.list[key]}`);
        }
    },
    
    add(name, number) {
        if (name in this.list) {
            console.log('He is already in list');
            return;
        }
        this.list[name] = number;
    },

    remove (name) {
        if (!(name in this.list)) {
            console.log('He is not in list');
            return;
        }
        delete this.list[name];
    }
}

teltegram.remove('Max');
teltegram.remove('Michael');
teltegram.remove('Michael');
teltegram.add('Steve', 123123);
teltegram.print();
