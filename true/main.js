const phoneBook = {
    "Khabib Nurmagomedov" : 89996925569,
       "Artem Demitrov" : 89269904302,
          "Lena Golovach" : 89383839399,
   checkObj() {
     console.log( this[ "Khabib Nurmagomedov" ] );
  },

    add( name, number) {
     this[ name ] = number;
    },

    delete() {
     delete this[ "Amanda Nunes" ];
     delete this[ "Narzan" ];
     delete this[ "Elon Musk"];
     delete this[ "Annimal" ];
    },
};


delete phoneBook["Lena Golovach"];
phoneBook["Elon Musk"] = 89385523102;
  phoneBook.Narzan = "water";
    console.log(phoneBook);

phoneBook.Steven = "Seagal";
phoneBook.Annimal = "Cat";
  phoneBook.Annimal = "Dog";
    console.log(phoneBook.Annimal);



phoneBook.checkObj();
  console.log( phoneBook );

phoneBook.add( "Amanda Nunes" , 89385555123);

phoneBook.delete( ["Amanda Nunes"] );
  console.log( phoneBook );




 delete phoneBook["Lena Golovach"];
   phoneBook["Elon Musk"] = 89385523102;
     phoneBook.Narzan = "water";
       console.log(phoneBook);

 phoneBook.Steven = "Seagal";
   phoneBook.Annimal = "Cat";
     phoneBook.Annimal = "Dog";
       console.log(phoneBook.Annimal);


  const phoneBook2 = {
    list : {
        "John": 123456789,
        "Jane Doe": 987654321,
        "Jim Smith": 111111111 
    },
  };

 for( const name in phoneBook2.list) {
    console.log(`(${name}`, `${phoneBook2.list[name]})`);
    
 }










    //    оператор in-- проверяет есть ли в объекте свойство
//     const phoneBook1 = {
//         list :{
//             "Tea" : "Green",
//             "Juse" : "Orange",
//             "Soda" : "Tarhun",
//         },
//     };

//    if( phoneBook1.list.Tea ) {
//       console.log( "Tea is here!" );
//    };

//    console.log( "Juse" in phoneBook1.list );



