// const phoneBook = {
//     list: {
//         "John": 123456789,
//         "Jane Doe": 987654321,
//         "Jim Smith": 111111111
//     },
//     add(name,number) {
//         this.list[name] = number;
//     }
// }
// phoneBook.add('John',99999);
// console.log(phoneBook.list);

// const phoneBook = {
//     list: {
//         "John": 123456789,
//         "Jane Doe": 987654321,
//         "Jim Smith": 111111111
//     },
//     log() {
//         console.log(this.list) // в этом случае this.list === phoneBook.list
//     }
// };
//
// phoneBook.log(); // { John: 123456789, 'Jane Doe': 987654321, 'Jim Smith': 111111111 }

const phoneBook = {
    list: {
        'Akhmed': 89992420099,
        'Muhammad': 89634104326,
    },
    add(name,number) {
        this.list[name] = number;
    },
    delete(name) {
        delete this.list[name];
    },
    show() {
        for(const name in phoneBook.list) {

            console.log(name + ' - ' + phoneBook.list[name]);
        }
    }
}
phoneBook.add('Mama',89634110120);
phoneBook.show();
