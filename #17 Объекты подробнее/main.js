const phoneBook = {
    list: {
      "Андрей": 123456789,
      "Матвей ": 987654321,
      "Ден": 111111111
    },
    add(name, number) { 
      this.list[name] = number; 
    },
    
    delete(name) {
       (delete this.list[name] );
       }
}
  
phoneBook.delete("Ден",111111111);
console.log(phoneBook.list.Ден); // Удалил
phoneBook.add ("Ебаный Зимбабвиец", 123123123);
console.log(phoneBook.list['Ебаный Зимбабвиец']); // Добавил
  console.log(phoneBook.list); // Вывод всех параметров (отдельно от задания для себя)