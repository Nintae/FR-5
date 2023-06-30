const stradaMentors = {
  list: {
    "first mentor": "Banan",
    "second mentor": "Danis",
    "third mentor": "Vitaly",
    "fourth mentor": "Dmitry S",
    "fifth mentor": "Igor Panov",
  },

  showMentors() {
    console.log(
      `Первый ментор: ${this.list["first mentor"]} \rВторой ментор: ${this.list["second mentor"]} \rТретий ментор: ${this.list["third mentor"]} \rЧетвёртый ментор: ${this.list["fourth mentor"]}\rПятый ментор: ${this.list["fifth mentor"]}`
    );
  },
};

stradaMentors.showMentors();




const obj = {
      list: 
      {
        
       "Егор": "Администратор",
       "Матвей": "Уборщик",
       "Кирилл": "Директор"
    
      },
      checkExist(key, value) {
        
        if (key in obj.list) {
          console.log(`Человек с именем ${key} существует в списке`)
        }else {
          console.log(`Человек c именем ${key} не существует в списке`)
        }
    
      }
    
    }
    
    obj.checkExist("Егор")
    obj.checkExist("Алёна")
    
    


    const phoneBook = {
  list: {
    "John": 123456789,
    "The Rock": 321654987,
    "Jason Stathem": 79523210995

  },
  
  showKey(){

    for(const name in phoneBook.list){
        
     console.log(`${name} - ${phoneBook.list[name]} `);
     
    
    };

  }

}

phoneBook.showKey()