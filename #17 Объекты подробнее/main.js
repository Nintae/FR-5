const phoneBook = {
    list: {
        "Матвей ": 987654321,
        "Андрей": 123456789,
        "Ден": 111111111
    },
    add(name, number) { 
      this.list[name] = number; 
    },
    
    delete(name) {
       (delete this.list[name] );
       }
}

  
for (const name in phoneBook.list) {

    console.log( ('Матвей -'), phoneBook.list[name] ); 
    break;  //Без break выводило 3 раза Матвея с разными номерами ,но после break вывод был Матвей+номер Андрея,исправил поменяв местами Матвея и Андрея 

  }

phoneBook.delete("Ден",111111111);
console.log(phoneBook.list.Ден); // Удалил
phoneBook.add ("Ебаный Зимбабвиец", 123123123);
console.log(phoneBook.list['Ебаный Зимбабвиец']); // Добавил
console.log(phoneBook.list); // Вывод всех параметров (отдельно от задания для себя)




