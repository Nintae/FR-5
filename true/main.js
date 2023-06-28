const phoneBook = {
     "Khabib Nurmagomedov" : 89996925569,
     "Artem Demitrov" : 89269904302,
     "Lena Golovach" : 89383839399,
   checkObj() {
     console.log(this["Khabib Nurmagomedov"]);
   }
};

phoneBook.checkObj();

  delete phoneBook["Lena Golovach"];
  phoneBook["Elon Musk"] = 89385523102;
  phoneBook.Narzan = "water";
console.log(phoneBook);

  phoneBook.Steven = "Seagal";
  phoneBook.Annimal = "Cat";
  phoneBook.Annimal = "Dog";
console.log(phoneBook.Annimal);


